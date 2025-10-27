import React from "react";
import "./Hero.css";

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            引领未来科技
            <span className="highlight">创新无限</span>
          </h1>
          <p className="hero-description">
            我们致力于通过最先进的技术解决方案，为企业提供数字化转型的完整服务。
            从人工智能到云计算，我们帮助您构建更智能、更高效的未来。
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">立即开始</button>
            <button className="btn btn-secondary">了解更多</button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <h3>500+</h3>
              <p>成功项目</p>
            </div>
            <div className="stat">
              <h3>50+</h3>
              <p>合作伙伴</p>
            </div>
            <div className="stat">
              <h3>99%</h3>
              <p>客户满意度</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
