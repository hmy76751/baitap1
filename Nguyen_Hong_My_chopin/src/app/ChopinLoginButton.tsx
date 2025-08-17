"use client";
import { useAddress } from "@chopinframework/react";

export function ChopinLoginButton() {
  const { address, login, logout, isLoading } = useAddress();

  if (isLoading)
    return (
      <button
        className="chopin-login-btn loading"
        style={{ minWidth: 200 }}
        disabled
      >
        <span className="spinner"></span> Đang kiểm tra...
      </button>
    );
  if (!address)
    return (
      <button
        className="chopin-login-btn vibrant"
        style={{ minWidth: 200 }}
        onClick={login}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" style={{marginRight:8,verticalAlign:'middle'}}><circle cx="11" cy="11" r="10" fill="#7e57c2"/><path d="M7 11l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        Đăng nhập với Chopin
      </button>
    );
  return (
    <button
      className="chopin-login-btn logout"
      style={{ minWidth: 200 }}
      onClick={() => logout()}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style={{marginRight:8,verticalAlign:'middle'}}><rect x="2" y="2" width="16" height="16" rx="4" fill="#e57373"/><path d="M7 13l6-6M7 7l6 6" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>
      Đăng xuất
    </button>
  );

// Custom styles for the new button
// You can move this to a CSS/SCSS file if preferred
if (typeof window !== 'undefined') {
  const styleId = 'chopin-login-btn-style';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.innerHTML = `
      .chopin-login-btn {
        font-family: 'Segoe UI', 'Roboto', Arial, sans-serif;
        font-size: 1.08rem;
        font-weight: 600;
        border: none;
        border-radius: 12px;
        padding: 12px 28px;
        box-shadow: 0 2px 12px #7e57c244;
        cursor: pointer;
        transition: background 0.2s, color 0.2s, box-shadow 0.2s, transform 0.1s;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        outline: none;
      }
      .chopin-login-btn.vibrant {
        background: linear-gradient(90deg,#7e57c2,#ab47bc);
        color: #fff;
      }
      .chopin-login-btn.vibrant:hover {
        background: linear-gradient(90deg,#ab47bc,#7e57c2);
        box-shadow: 0 4px 16px #ab47bc55;
        transform: translateY(-2px) scale(1.03);
      }
      .chopin-login-btn.logout {
        background: linear-gradient(90deg,#e57373,#ffb74d);
        color: #fff;
      }
      .chopin-login-btn.logout:hover {
        background: linear-gradient(90deg,#ffb74d,#e57373);
        box-shadow: 0 4px 16px #e5737355;
        transform: translateY(-2px) scale(1.03);
      }
      .chopin-login-btn.loading {
        background: #e0e0e0;
        color: #888;
        cursor: not-allowed;
        position: relative;
      }
      .chopin-login-btn .spinner {
        width: 18px;
        height: 18px;
        border: 3px solid #b39ddb;
        border-top: 3px solid #7e57c2;
        border-radius: 50%;
        display: inline-block;
        margin-right: 8px;
        animation: spin 1s linear infinite;
        vertical-align: middle;
      }
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
  }
}
}
