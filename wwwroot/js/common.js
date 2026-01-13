window.showToastr = (type, message) => {
    if (!window.toastr) return;

    toastr.options.closeButton = true;
    toastr.options.positionClass = "toast-top-right";

    if (type === "success") toastr.success(message);
    else if (type === "error") toastr.error(message);
    else toastr.info(message);
};

window.ShowSwal = (type, message) => {
    if (!window.Swal) return;
    Swal.fire({ icon: type, title: message });
};
