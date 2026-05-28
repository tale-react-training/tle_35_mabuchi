export const Header = () => {
  return (
    <header>
      <div className="header-top">
        <h3>ヘッダーロゴ</h3>
          <address>
            <a href="tel">phone</a>
            090-0000-0000
            <a href="E-mailto">E-mail</a>
            LH_LP@gmail.com
          </address>
          <nav>
            <ul>
              <li>
                <p>Shop By Categories</p>
              </li>
              <li>
                <a href="#top">TOP</a>
              </li>
              <li>
                <a href="#pet-clothing">PetClothing</a>
              </li>
              <li>
                <a href="#pet-foodies">PetFoodies</a>
              </li>
              <li>
                <a href="#best-selling-products">BestSellingProducts</a>
              </li>
              <li>
                <a href="#latest-blog-posts">LatestBlogPosts</a>
              </li>
            </ul>
            <div className="header-actions">
              <button>
                <img src="" alt="ログインボタン" />
              </button>
              <button>
                <img src="" alt="お気に入りボタン" />
              </button>
              <button>
                <img src="" alt="カートボタン" />
              </button>
            </div>
          </nav>
      </div>
      <div className="header-main">
        <img src="" alt="ヘッダー画像" />
        <h1>ヘッダータイトル</h1>
        <button>SHOP NOW→</button>
      </div>
    </header>
  );
};