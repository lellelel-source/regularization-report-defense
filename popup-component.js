/**
 * @class PopupComponent
 * @description Creates an interactive, reusable modal window component.
 *
 * @param {HTMLElement} triggerElement - The HTML element that triggers the modal to open.
 * @param {object} modalData - The data object for the modal content.
 * @param {string} modalData.id - A unique ID for the modal element.
 * @param {string} modalData.title - The title to be displayed in the modal header.
 * @param {string} modalData.icon - The SVG string for the icon in the modal header.
 * @param {string} modalData.themeColor - The color theme for the modal (e.g., 'sky', 'violet').
 * @param {string[]|string} modalData.content - An array of strings for a list view, or a raw HTML string for custom content.
 * @param {object} [callbacks={}] - Optional callbacks for external logic.
 * @param {function} [callbacks.onShow] - Callback executed when the modal is shown.
 * @param {function} [callbacks.onHide] - Callback executed when the modal is hidden.
 */
class PopupComponent {
    constructor(triggerElement, modalData, callbacks = {}) {
        this.triggerElement = triggerElement;
        this.modalData = modalData;
        this.modalElement = null;
        this.onShow = callbacks.onShow;
        this.onHide = callbacks.onHide;
        this._createModal();
        this._setupEventListeners();
    }

    /**
     * @private
     * @description Creates the modal's HTML structure and appends it to the document body.
     */
    _createModal() {
        const modalContainer = document.createElement('div');
        modalContainer.id = this.modalData.id;
        modalContainer.className = 'fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity duration-300 opacity-0 pointer-events-none';

        let contentHTML = '';
        if (Array.isArray(this.modalData.content)) {
            const itemsHTML = this.modalData.content.map(item => `
                <div class="flex items-center space-x-4">
                    <div class="w-2.5 h-2.5 rounded-full bg-${this.modalData.themeColor}-400 flex-shrink-0"></div>
                    <p class="text-3xl text-gray-200">${item}</p>
                </div>
            `).join('');
            contentHTML = `<div class="p-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">${itemsHTML}</div>`;
        } else if (typeof this.modalData.content === 'string') {
            contentHTML = `<div class="p-10 text-left text-xl text-gray-300 leading-relaxed">${this.modalData.content}</div>`;
        }

        modalContainer.innerHTML = `
            <div class="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 w-full max-w-3xl rounded-xl shadow-2xl flex flex-col max-h-[90vh]">
                 <div class="flex items-center justify-between p-6 border-b border-gray-700 flex-shrink-0">
                    <div class="flex items-center min-w-0">
                        ${this.modalData.icon}
                        <h3 class="text-3xl font-bold text-${this.modalData.themeColor}-400 truncate">${this.modalData.title}</h3>
                    </div>
                    <button class="popup-close-button text-gray-400 hover:text-white flex-shrink-0 ml-4">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                <div class="overflow-y-auto">
                    ${contentHTML}
                </div>
            </div>
        `;
        
        document.body.appendChild(modalContainer);
        this.modalElement = modalContainer;
    }

    /**
     * @private
     * @description Sets up event listeners for the trigger element, close button, and background overlay.
     */
    _setupEventListeners() {
        if (this.triggerElement) {
            this.triggerElement.addEventListener('click', (e) => {
                e.preventDefault();
                this.show();
            });
        }

        const closeButton = this.modalElement.querySelector('.popup-close-button');
        closeButton.addEventListener('click', () => this.hide());

        this.modalElement.addEventListener('click', (e) => {
            if (e.target === this.modalElement) {
                this.hide();
            }
        });
    }

    /**
     * @description Displays the modal with a fade-in and scale-up animation.
     */
    show() {
        this.modalElement.classList.remove('pointer-events-none', 'opacity-0');
        this.modalElement.querySelector('.bg-gradient-to-br').classList.remove('scale-95');
        if (this.onShow) this.onShow();
    }

    /**
     * @description Hides the modal with a fade-out and scale-down animation.
     */
    hide() {
        this.modalElement.classList.add('opacity-0');
        this.modalElement.querySelector('.bg-gradient-to-br').classList.add('scale-95');
        setTimeout(() => {
            this.modalElement.classList.add('pointer-events-none');
        }, 300);
        if (this.onHide) this.onHide();
    }
}
