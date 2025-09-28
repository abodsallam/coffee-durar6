$(document).ready(function() {
    
   
    window.showToast = function(message, type = 'info') {
        var $toast = $('#liveToast');
        var $toastHeader = $toast.find('.toast-header');

        $toast.find('.toast-body').html(message);
        var toastEl = document.getElementById('liveToast');
        var toast = new bootstrap.Toast(toastEl);
        toast.show();
    }

   
    function loadModalContent(linkId, modalId, templateId, loadingMessage) {
        $(linkId).click(function(e) {
            e.preventDefault();
            var $modalBody = $(modalId).find('.modal-body');
            var $template = $(templateId).html(); 
            
            $modalBody.html('<p class="text-center text-dark"><i class="fas fa-spinner fa-spin me-2"></i>' + loadingMessage + '</p>');

            var currentModal = new bootstrap.Modal(document.getElementById(modalId.substring(1)));
            currentModal.show();
            
            setTimeout(function() {
                $modalBody.html($template);
                showToast('✅ تم تحميل النموذج بنجاح.', 'success');
            }, 500); 
        });
    }

    loadModalContent('#registerLink', '#registerModal', '#registerFormTemplate', 'جاري تحميل نموذج التسجيل...');

    loadModalContent('#forgotPasswordLink', '#forgotModal', '#forgotFormTemplate', 'جاري تحميل نموذج استعادة كلمة المرور...');

});