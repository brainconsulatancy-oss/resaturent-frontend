import { useEffect, useRef } from 'react';

export default function WorkspaceDialog({ children, onClose, label = 'Edit record' }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    // Avoid calling element.close() in cleanup: in React StrictMode it queues a
    // native `close` event that fires `onClose` and immediately unmounts the modal.
    if (element && !element.open) element.showModal();
  }, []);
  return <dialog className="ws-dialog" ref={dialog} aria-label={label} onClose={onClose} onClick={event => {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose?.();
  }}>{children}</dialog>;
}
