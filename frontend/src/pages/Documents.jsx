
import { useEffect, useRef, useState } from "react";
import documentService from "../services/document.service";

function Documents() {
    const [documents, setDocuments] = useState([]);
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");
    const fileInputRef = useRef(null);

    const loadDocuments = async () => {
        try {
            setLoading(true);
            const data = await documentService.getDocuments();
            setDocuments(data);
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load documents.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDocuments();
    }, []);

    const handleUpload = async (event) => {
        event.preventDefault();

        if (!file) {
            setError("Please select a PDF or TXT file.");
            return;
        }

        try {
            setError("");
            setUploading(true);

            await documentService.uploadDocument(file);

            setFile(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }

            await loadDocuments();
        } catch (err) {
            setError(err.response?.data?.message || "Upload failed.");
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this document?")) {
            return;
        }

        try {
            setError("");
            await documentService.deleteDocument(id);
            await loadDocuments();
        } catch (err) {
            setError(err.response?.data?.message || "Unable to delete document.");
        }
    };

    const formatSize = (bytes) => {
        return `${(Number(bytes) / 1024).toFixed(1)} KB`;
    };

    return (
        <div className="container py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold mb-1">My Documents</h2>
                    <p className="text-secondary mb-0">
                        Upload documents and let AI learn from them.
                    </p>
                </div>
                <span className="badge text-bg-primary">
                    {documents.length} Documents
                </span>
            </div>

            {error && ( 
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            <div className="col-md-6 m-auto">
                <div className="card border-0 shadow-sm mb-4">
                    <div className="card-body p-4">
                        <h5 className="fw-semibold mb-3">Upload a document</h5>
                        <form onSubmit={handleUpload}>
                            <div className="mb-3">
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    className="form-control"
                                    accept=".pdf,.txt,application/pdf,text/plain"
                                    onChange={(event) => setFile(event.target.files[0] || null)}
                                />
                                <small className="text-secondary">
                                    PDF or TXT files. Maximum size: 5 MB.
                                </small>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={!file || uploading}
                            >
                                {uploading ? "Processing..." : "Upload Document"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                    <h5 className="fw-semibold mb-3">Uploaded Documents</h5>

                    {loading ? (
                        <p className="text-secondary">Loading documents...</p>
                    ) : documents.length === 0 ? (
                        <p className="text-secondary mb-0">
                            No documents uploaded yet.
                        </p>
                    ) : (
                        <div className="document-list-container">
                            <table className="table table-hover align-middle">
                                <thead>
                                    <tr>
                                        <th>Document</th>
                                        <th>Type</th>
                                        <th>Size</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {documents.map((doc) => (
                                        <tr key={doc.id}>
                                            <td className="fw-medium">
                                                {doc.originalName}
                                            </td>
                                            <td>{doc.mimeType}</td>
                                            <td>{formatSize(doc.fileSize)}</td>
                                            <td>
                                                <span className={`badge ${doc.status === "completed"
                                                        ? "text-bg-success"
                                                        : doc.status === "failed"
                                                            ? "text-bg-danger"
                                                            : "text-bg-warning"
                                                    }`}>
                                                    {doc.status}
                                                </span>
                                            </td>
                                            <td>
                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => handleDelete(doc.id)}
                                                    disabled={doc.status === "processing"}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Documents;
