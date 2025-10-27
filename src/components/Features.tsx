import React from "react";
import "./Features.css";

const Features: React.FC = () => {
  const features = [
    {
      icon: "🚀",
      title: "高性能",
      description: "采用最新的技术栈，确保应用运行流畅，响应迅速",
    },
    {
      icon: "🔒",
      title: "安全可靠",
      description: "企业级安全标准，保护您的数据安全和隐私",
    },
    {
      icon: "⚡",
      title: "快速部署",
      description: "一键部署，快速上线，让您的想法快速变为现实",
    },
    {
      icon: "📱",
      title: "响应式设计",
      description: "完美适配各种设备，提供一致的用户体验",
    },
    {
      icon: "🛠️",
      title: "易于维护",
      description: "清晰的代码结构，完善的文档，降低维护成本",
    },
    {
      icon: "🌐",
      title: "全球化支持",
      description: "多语言支持，助力您的业务走向全球",
    },
  ];

  return (
    <section id="features" className="features">
      <div className="container">
        <div className="section-header">
          <h2>产品特性</h2>
          <p>我们提供全方位的技术解决方案，满足您的各种需求</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
