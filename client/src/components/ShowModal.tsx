type SuccessModalProps = {
    onClose: () => void;
};

export default function ShowModal({
    onClose
}: SuccessModalProps) {

    return (
        <div className="modal-overlay">
            <div
                className="modal-content"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
            >
                <div className="success-icon">✓</div>

                <h2 id="modal-title">Message sent!</h2>

                <p>Your message has been sent successfully.</p>

                <button onClick={onClose} type="button">
                    Done
                </button>
            </div>
        </div>
    );
}