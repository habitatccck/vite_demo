import React from "react";
import "./Footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>创新科技</h3>
            <p>引领未来科技，创新无限可能</p>
            <div className="social-links">
              <a href="#" className="social-link">
                微博
              </a>
              <a href="#" className="social-link">
                微信
              </a>
              <a href="#" className="social-link">
                知乎
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>产品服务</h4>
            <ul>
              <li>
                <a href="#">Web开发</a>
              </li>
              <li>
                <a href="#">移动应用</a>
              </li>
              <li>
                <a href="#">云计算</a>
              </li>
              <li>
                <a href="#">人工智能</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>解决方案</h4>
            <ul>
              <li>
                <a href="#">企业数字化</a>
              </li>
              <li>
                <a href="#">电商平台</a>
              </li>
              <li>
                <a href="#">数据管理</a>
              </li>
              <li>
                <a href="#">系统集成</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>支持</h4>
            <ul>
              <li>
                <a href="#">帮助中心</a>
              </li>
              <li>
                <a href="#">技术文档</a>
              </li>
              <li>
                <a href="#">API文档</a>
              </li>
              <li>
                <a href="#">联系我们</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 创新科技有限公司. 保留所有权利.</p>
          <div className="footer-links">
            <a href="#">隐私政策</a>
            <a href="#">服务条款</a>
            <a href="#">Cookie政策</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
