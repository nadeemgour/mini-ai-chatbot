
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import chatService from "../services/chat.service";
import { Link } from "react-router-dom";

function Chat() {
    const [conversations, setConversations] = useState([]);
    const [conversationId, setConversationId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");

    const [loading, setLoading] = useState(false);
    const [loadingHistory, setLoadingHistory] = useState(false);
    const [error, setError] = useState("");
    const [copiedIndex, setCopiedIndex] = useState(null);

    const bottomRef = useRef(null);
    const inputRef = useRef(null);

    const loadConversations = async () => {
        try {
            const data = await chatService.getConversations();
            setConversations(data.conversations || []);
        } catch {
            setError("Unable to load conversations.");
        }
    };

    useEffect(() => {
        loadConversations();
    }, []);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    const handleNewChat = () => {
        setConversationId(null);
        setMessages([]);
        setInput("");
        setError("");
        inputRef.current?.focus();
    };

    const handleSelectConversation = async (id) => {
        if (loading) return;

        setConversationId(id);
        setMessages([]);
        setError("");
        setLoadingHistory(true);

        try {
            const data = await chatService.getMessages(id);

            setMessages(
                (data.messages || []).map((message) => ({
                    role: message.role,
                    content: message.content,
                    createdAt: message.createdAt || message.created_at || null,
                }))
            );
        } catch {
            setError("Unable to load conversation messages.");
        } finally {
            setLoadingHistory(false);
        }
    };

    const handleSend = async (e) => {
        e?.preventDefault();

        const message = input.trim();

        if (!message || loading || loadingHistory) return;

        setInput("");
        setError("");

        setMessages((previous) => [
            ...previous,
            {
                role: "user",
                content: message,
                createdAt: new Date().toISOString(),
            },
        ]);

        setLoading(true);

        try {
            const response = await chatService.sendMessage(
                message,
                conversationId
            );

            setConversationId(response.conversationId);

            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content: response.reply,
                    createdAt: new Date().toISOString(),
                },
            ]);

            await loadConversations();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
            inputRef.current?.focus();
        }
    };

    const handleCopy = async (content, index) => {
        try {
            await navigator.clipboard.writeText(content);
            setCopiedIndex(index);

            setTimeout(() => {
                setCopiedIndex((current) =>
                    current === index ? null : current
                );
            }, 2000);
        } catch {
            setError("Unable to copy response.");
        }
    };

    const formatTime = (date) => {
        if (!date) return "";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "";

        return parsedDate.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const handleRename = async (conversation) => {
        const newTitle = window.prompt(
            "Enter conversation title:",
            conversation.title || ""
        );

        if (!newTitle || !newTitle.trim()) return;

        try {
            await chatService.renameConversation(
                conversation.id,
                newTitle.trim()
            );

            await loadConversations();
        } catch {
            setError("Unable to rename conversation.");
        }
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this conversation?"
        );

        if (!confirmed) return;

        try {
            await chatService.deleteConversation(id);

            setConversations((previous) =>
                previous.filter((item) => item.id !== id)
            );

            if (conversationId === id) {
                handleNewChat();
            }
        } catch {
            setError("Unable to delete conversation.");
        }
    };

    const handleRegenerate = async () => {
        if (!conversationId || loading || loadingHistory) return;

        const lastAssistantIndex = messages.length - 1;

        if (
            lastAssistantIndex < 0 ||
            messages[lastAssistantIndex].role !== "assistant"
        ) {
            return;
        }

        setError("");
        setLoading(true);

        try {
            const response = await chatService.regenerateResponse(conversationId);

            setMessages((previous) =>
                previous.map((message, index) =>
                    index === lastAssistantIndex
                        ? {
                            ...message,
                            content: response.reply,
                            createdAt: new Date().toISOString(),
                        }
                        : message
                )
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to regenerate response."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid bg-light p-0 chat-shell">
            <div className="row g-0 h-100">

                {/* Main Chat */}
                <main className="col-12 col-md-9 col-lg-9 d-flex flex-column chat-main">

                    {/* Header */}
                    <header className="align-items-center bg-white border-bottom d-flex justify-content-between p-3">
                        <div>
                            <h5 className="mb-1">
                                <i className="bi bi-robot me-2"></i>
                                AI Assistant
                            </h5>
                            <small className="text-muted">
                                Ask questions about your documents
                            </small>
                        </div>

                        <Link className="nav-link text-dark" to="/logout">
                            Logout
                            <i className="bi bi-arrow-right-square-fill fs-5 ms-2"></i>
                        </Link>
                    </header>

                    {/* Messages */}
                    <div className="chat-messages flex-grow-1 overflow-auto p-3 p-md-4">

                        {loadingHistory && (
                            <div className="text-center text-muted py-5">
                                <div className="spinner-border spinner-border-sm me-2"></div>
                                Loading conversation...
                            </div>
                        )}

                        {!loadingHistory && messages.length === 0 && (
                            <div className="h-100 d-flex flex-column justify-content-center align-items-center text-center">
                                <i className="bi bi-robot display-1 text-primary mb-3"></i>
                                <h4>How can I help you?</h4>
                                <p className="text-muted">
                                    Ask questions about your uploaded documents.
                                </p>
                            </div>
                        )}

                        {!loadingHistory && messages.map((message, index) => (
                            <div
                                key={index}
                                className={`d-flex mb-4 ${
                                    message.role === "user"
                                        ? "justify-content-end"
                                        : "justify-content-start"
                                }`}
                            >
                                <div
                                    className={`message-bubble p-3 rounded-3 ${
                                        message.role === "user"
                                            ? "bg-primary text-white"
                                            : "bg-white border"
                                    }`}
                                    style={{
                                        maxWidth: "85%",
                                        minWidth: "80px",
                                        overflowWrap: "anywhere",
                                    }}
                                >
                                    <div className="small fw-semibold mb-2">
                                        {message.role === "user"
                                            ? "You"
                                            : "AI Assistant"}
                                    </div>

                                    {message.role === "assistant" ? (
                                        <>
                                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                {message.content}
                                            </ReactMarkdown>

                                            <div className="message-actions d-flex align-items-center gap-3 mt-3 pt-2 border-top">
                                                <button
                                                    className="btn btn-sm btn-light"
                                                    onClick={() =>
                                                        handleCopy(message.content, index)
                                                    }
                                                    title="Copy response"
                                                >
                                                    <i className={`bi ${
                                                        copiedIndex === index
                                                            ? "bi-check2"
                                                            : "bi-clipboard"
                                                    } me-1`}></i>
                                                    {copiedIndex === index
                                                        ? "Copied"
                                                        : "Copy"}
                                                </button>

                                                {index === messages.length - 1 && (
                                                    <button
                                                        className="btn btn-sm btn-light"
                                                        onClick={handleRegenerate}
                                                        disabled={loading}
                                                        title="Regenerate response"
                                                    >
                                                        <i className="bi bi-arrow-clockwise me-1"></i>
                                                        Regenerate
                                                    </button>
                                                )}

                                                <small className="text-muted">
                                                    {formatTime(message.createdAt)}
                                                </small>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div style={{ whiteSpace: "pre-wrap" }}>
                                                {message.content}
                                            </div>

                                            <div className="text-end mt-2">
                                                <small className="text-white-50">
                                                    {formatTime(message.createdAt)}
                                                </small>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}

                        {/* AI Loading Animation */}
                        {loading && (
                            <div className="d-flex justify-content-start mb-3">
                                <div className="bg-white border rounded-3 p-3">
                                    <div className="small fw-semibold mb-2">
                                        AI Assistant
                                    </div>

                                    <div className="typing-indicator">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={bottomRef}></div>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="alert alert-danger mx-3 mb-2">
                            {error}
                        </div>
                    )}

                    {/* Input */}
                    <footer className="bg-white border-top p-3">
                        <form onSubmit={handleSend}>
                            <div className="input-group">
                                <textarea
                                    ref={inputRef}
                                    className="form-control"
                                    rows="1"
                                    placeholder="Type your message..."
                                    value={input}
                                    onChange={(e) =>
                                        setInput(e.target.value)
                                    }
                                    onKeyDown={(e) => {
                                        if (
                                            e.key === "Enter" &&
                                            !e.shiftKey
                                        ) {
                                            e.preventDefault();
                                            handleSend();
                                        }
                                    }}
                                    disabled={loading || loadingHistory}
                                />

                                <button
                                    className="btn btn-primary px-4"
                                    type="submit"
                                    disabled={
                                        !input.trim() ||
                                        loading ||
                                        loadingHistory
                                    }
                                >
                                    <i className="bi bi-send-fill"></i>
                                </button>
                            </div>

                            <small className="text-muted">
                                Enter to send · Shift + Enter for a new line
                            </small>
                        </form>
                    </footer>
                </main>

                {/* Sidebar */}
                <aside className="col-12 col-md-3 col-lg-3 bg-dark text-white p-3 chat-sidebar">

                    <button
                        className="btn btn-outline-light w-100 mb-4"
                        onClick={handleNewChat}
                        disabled={loading}
                    >
                        <i className="bi bi-plus-lg me-2"></i>
                        New Chat
                    </button>

                    <h6 className="text-secondary mb-3">
                        YOUR CONVERSATIONS
                    </h6>

                    <div className="conversation-list flex-grow-1">
                        {conversations.length === 0 && (
                            <p className="text-secondary small">
                                No conversations yet.
                            </p>
                        )}

                        {conversations.map((conversation) => (
                            <div
                                key={conversation.id}
                                className={`conversation-item rounded p-2 mb-2 ${
                                    conversationId === conversation.id
                                        ? "bg-secondary"
                                        : ""
                                }`}
                            >
                                <div className="d-flex align-items-center gap-2">
                                    <button
                                        className="btn btn-link text-white text-decoration-none text-start p-0 flex-grow-1 text-truncate"
                                        onClick={() =>
                                            handleSelectConversation(conversation.id)
                                        }
                                        title={conversation.title}
                                    >
                                        <i className="bi bi-chat-left-text me-2"></i>
                                        {conversation.title || "New conversation"}
                                    </button>

                                    <div className="dropdown">
                                        <button
                                            className="btn btn-sm text-white"
                                            data-bs-toggle="dropdown"
                                            type="button"
                                        >
                                            <i className="bi bi-three-dots"></i>
                                        </button>

                                        <ul className="dropdown-menu dropdown-menu-end">
                                            <li>
                                                <button
                                                    className="dropdown-item"
                                                    onClick={() =>
                                                        handleRename(conversation)
                                                    }
                                                >
                                                    <i className="bi bi-pencil me-2"></i>
                                                    Rename
                                                </button>
                                            </li>

                                            <li>
                                                <button
                                                    className="dropdown-item text-danger"
                                                    onClick={() =>
                                                        handleDelete(conversation.id)
                                                    }
                                                >
                                                    <i className="bi bi-trash me-2"></i>
                                                    Delete
                                                </button>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>
            </div>
        </div>
    );
}

export default Chat;
