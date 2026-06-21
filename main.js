
        function toggleModal(modalId) {
            const modal = document.getElementById(modalId);
            modal.classList.toggle('hidden');
        }

        function handlePartnerJoin(event) {
            event.preventDefault();
            toggleModal('modal-join');
            
            const toast = document.getElementById('toast-message');
            toast.classList.remove('hidden');
            setTimeout(() => {
                toast.classList.add('hidden');
            }, 4000);
        }
    