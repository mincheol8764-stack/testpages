/**
 * HeaderComponent: 웹사이트의 헤더를 정의하는 웹 컴포넌트
 */
class HeaderComponent extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        shadow.innerHTML = `
            <style>
                header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1rem 2.5rem;
                    position: fixed;
                    width: 100%;
                    top: 0;
                    z-index: 1000;
                    box-sizing: border-box;
                    transition: background-color 0.4s ease, box-shadow 0.4s ease;
                    background-color: transparent;
                }
                header.scrolled {
                    background-color: rgba(255, 255, 255, 0.95);
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }
                .logo {
                    color: white;
                    font-size: 1.8rem;
                    font-weight: bold;
                    font-family: 'Noto Serif KR', serif;
                    text-shadow: 0 1px 4px rgba(0,0,0,0.4);
                }
                header.scrolled .logo {
                    color: #333;
                    text-shadow: none;
                }
                nav a {
                    color: white;
                    text-decoration: none;
                    margin: 0 1.5rem;
                    font-size: 1rem;
                    font-weight: 500;
                    transition: color 0.3s ease;
                    text-shadow: 0 1px 4px rgba(0,0,0,0.4);
                }
                header.scrolled nav a {
                    color: #555;
                    text-shadow: none;
                }
                nav a:hover {
                    color: #ddd;
                }
                header.scrolled nav a:hover {
                    color: #000;
                }
                 /* Mobile Navigation (Hidden by default) */
                .menu-toggle {
                    display: none;
                    cursor: pointer;
                }

                @media (max-width: 768px) {
                    nav {
                        display: none; /* Hide nav links */
                    }
                    .menu-toggle {
                        display: block; /* Show hamburger icon */
                        /* Add styles for the hamburger icon */
                    }
                }
            </style>
            <header id="main-header">
                <div class="logo">복내리스테이</div>
                <nav>
                    <a href="#about">소개</a>
                    <a href="#rooms">공간</a>
                    <a href="#gallery">갤러리</a>
                    <a href="#location">오시는 길</a>
                </nav>
                 <div class="menu-toggle">
                    <!-- Add hamburger icon here, e.g., using spans or an SVG -->
                 </div>
            </header>
        `;
    }
}

/**
 * FooterComponent: 웹사이트의 푸터를 정의하는 웹 컴포넌트
 */
class FooterComponent extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        shadow.innerHTML = `
            <style>
                footer {
                    background: #222;
                    color: #aaa;
                    text-align: center;
                    padding: 3rem 2rem;
                }
                p {
                    margin: 0;
                    font-size: 0.9rem;
                }
            </style>
            <footer>
                <p>&copy; 2023 BNR Stay (복내리스테이). All Rights Reserved.</p>
            </footer>
        `;
    }
}

// 커스텀 엘리먼트 등록
customElements.define('header-component', HeaderComponent);
customElements.define('footer-component', FooterComponent);

// 스크롤 이벤트: 헤더 배경색 변경
window.addEventListener('scroll', () => {
    const header = document.querySelector('header-component')?.shadowRoot.querySelector('#main-header');
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});
