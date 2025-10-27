import React from "react";
import "./About.css";

const About: React.FC = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2>关于我们</h2>
            <p className="about-description">
              我们是一家专注于创新科技的公司，成立于2020年。我们的团队由一群充满激情的工程师、
              设计师和产品经理组成，致力于通过技术的力量解决现实世界的问题。
            </p>
            <p className="about-description">
              从初创公司到大型企业，我们为各种规模的客户提供定制化的技术解决方案。
              我们相信技术应该服务于人，让生活变得更美好。
            </p>
            <div className="about-stats">
              <div className="about-stat">
                <h3>4+</h3>
                <p>年行业经验</p>
              </div>
              <div className="about-stat">
                <h3>100+</h3>
                <p>专业团队</p>
              </div>
              <div className="about-stat">
                <h3>24/7</h3>
                <p>技术支持</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="image-placeholder">
              <div className="placeholder-content">
                <div className="placeholder-icon">💻</div>
                <p>我们的工作环境</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
