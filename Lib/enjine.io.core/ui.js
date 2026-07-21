import $ from "jquery";

/**
 * The main UI class for managing components and modals.
 */
class UI {
    constructor() {
        this.modal = null;
    }

    /**
     * Displays a modal with the specified content.
     * @param {string|jQuery} content The content to be displayed in the modal.
     */
    showModal(content) {
        if (!this.modal) {
            this.modal = $('<div class="modal"></div>');
            $('body').append(this.modal);
        }
        this.modal.html(content);
        this.modal.show();
    }

    /**
     * Hides the currently displayed modal.
     */
    hideModal() {
        if (this.modal) {
            this.modal.hide();
        }
    }
}

export const ui = new UI();
