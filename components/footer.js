class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background-color: #f9fafb;
                }
                .social-icon:hover {
                    color: #4f46e5;
                    transform: translateY(-2px);
                }
                .social-icon {
                    transition: all 0.2s ease;
                }
            </style>
            <footer class="mt-12 border-t border-gray-200">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div class="md:flex md:items-center md:justify-between">
                        <div class="flex justify-center md:order-2 space-x-6">
                            <a href="#" class="social-icon text-gray-400 hover:text-indigo-600">
                                <i data-feather="twitter" class="w-5 h-5"></i>
                            </a>
                            <a href="#" class="social-icon text-gray-400 hover:text-indigo-600">
                                <i data-feather="github" class="w-5 h-5"></i>
                            </a>
                            <a href="#" class="social-icon text-gray-400 hover:text-indigo-600">
                                <i data-feather="instagram" class="w-5 h-5"></i>
                            </a>
                            <a href="#" class="social-icon text-gray-400 hover:text-indigo-600">
                                <i data-feather="linkedin" class="w-5 h-5"></i>
                            </a>
                        </div>
                        <div class="mt-8 md:mt-0 md:order-1">
                            <p class="text-center text-sm text-gray-500">
                                &copy; ${new Date().getFullYear()} PDF to QR Wizard. All rights reserved.
                            </p>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);