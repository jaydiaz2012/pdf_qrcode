class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                nav {
                    transition: all 0.3s ease;
                }
                .nav-link:hover {
                    color: #4f46e5;
                }
                .nav-link:hover i {
                    stroke: #4f46e5;
                }
            </style>
            <nav class="bg-white shadow-sm">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex justify-between h-16">
                        <div class="flex items-center">
                            <a href="/" class="flex items-center space-x-2">
                                <i data-feather="file-text" class="w-6 h-6 text-indigo-600"></i>
                                <span class="text-xl font-bold text-gray-800">PDF to QR</span>
                            </a>
                        </div>
                        <div class="hidden md:flex items-center space-x-8">
                            <a href="/" class="nav-link text-gray-600 hover:text-indigo-600 flex items-center">
                                <i data-feather="home" class="w-4 h-4 mr-1"></i>
                                Home
                            </a>
                            <a href="/about" class="nav-link text-gray-600 hover:text-indigo-600 flex items-center">
                                <i data-feather="info" class="w-4 h-4 mr-1"></i>
                                About
                            </a>
                            <a href="/contact" class="nav-link text-gray-600 hover:text-indigo-600 flex items-center">
                                <i data-feather="mail" class="w-4 h-4 mr-1"></i>
                                Contact
                            </a>
                        </div>
                        <div class="flex items-center md:hidden">
                            <button id="mobile-menu-button" class="text-gray-500 hover:text-gray-700">
                                <i data-feather="menu" class="w-6 h-6"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-gray-200">
                    <div class="px-4 py-3 space-y-2">
                        <a href="/" class="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-50 flex items-center">
                            <i data-feather="home" class="w-4 h-4 mr-2"></i>
                            Home
                        </a>
                        <a href="/about" class="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-50 flex items-center">
                            <i data-feather="info" class="w-4 h-4 mr-2"></i>
                            About
                        </a>
                        <a href="/contact" class="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-50 flex items-center">
                            <i data-feather="mail" class="w-4 h-4 mr-2"></i>
                            Contact
                        </a>
                    </div>
                </div>
            </nav>
        `;
        
        this.shadowRoot.getElementById('mobile-menu-button').addEventListener('click', () => {
            const menu = this.shadowRoot.getElementById('mobile-menu');
            menu.classList.toggle('hidden');
        });
    }
}

customElements.define('custom-navbar', CustomNavbar);