/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { School, Users, GraduationCap, Sparkles, FlaskConical, Atom, TestTubes, Beaker } from 'lucide-react';

export default function AboutView() {
  return (
    <div className="about-page">
      {/* Floating decorative chemistry elements */}
      <div className="about-floating-elements">
        <span className="about-deco about-deco-1">⚗️</span>
        <span className="about-deco about-deco-2">🔬</span>
        <span className="about-deco about-deco-3">🧪</span>
        <span className="about-deco about-deco-4">⚛️</span>
        <span className="about-deco about-deco-5">🧫</span>
        <span className="about-deco about-deco-6">💊</span>
      </div>

      {/* Hero Card */}
      <div className="about-hero-card">
        <div className="about-hero-badge">
          <School size={16} />
          <span>Trường THCS Liên Ninh</span>
        </div>

        <div className="about-hero-title-wrapper">
          <div className="about-hero-icon">🧪</div>
          <h1 className="about-hero-title">AI ChemEdu</h1>
        </div>

        <p className="about-hero-description">
          Nền tảng học tập thông minh tích hợp Trí Tuệ Nhân Tạo
          nhằm cá nhân hóa việc học cho học sinh THCS
        </p>

        {/* Feature pills */}
        <div className="about-feature-pills">
          <span className="about-pill about-pill-purple">
            <Sparkles size={14} />
            AI Thông minh
          </span>
          <span className="about-pill about-pill-teal">
            <FlaskConical size={14} />
            Hóa học vui
          </span>
          <span className="about-pill about-pill-orange">
            <Atom size={14} />
            Cá nhân hóa
          </span>
        </div>
      </div>

      {/* Team Section */}
      <div className="about-section-grid">
        {/* Người thực hiện */}
        <div className="about-team-card">
          <div className="about-team-header">
            <div className="about-team-icon about-team-icon-blue">
              <Users size={22} />
            </div>
            <h2 className="about-team-title">Người thực hiện</h2>
          </div>

          <div className="about-member-list">
            <div className="about-member-card">
              <div className="about-member-avatar about-avatar-gradient-1">
                <span>S</span>
              </div>
              <div className="about-member-info">
                <p className="about-member-name">Nguyễn Tài Sang</p>
                <span className="about-member-class">Lớp 8A2</span>
              </div>
              <span className="about-member-emoji">🧑‍🔬</span>
            </div>

            <div className="about-member-card">
              <div className="about-member-avatar about-avatar-gradient-2">
                <span>L</span>
              </div>
              <div className="about-member-info">
                <p className="about-member-name">Mai Phương Ly</p>
                <span className="about-member-class">Lớp 8A4</span>
              </div>
              <span className="about-member-emoji">👩‍🔬</span>
            </div>
          </div>
        </div>

        {/* Giáo viên hướng dẫn */}
        <div className="about-team-card">
          <div className="about-team-header">
            <div className="about-team-icon about-team-icon-amber">
              <GraduationCap size={22} />
            </div>
            <h2 className="about-team-title">Giáo viên hướng dẫn</h2>
          </div>

          <div className="about-member-list">
            <div className="about-member-card about-member-card-highlight">
              <div className="about-member-avatar about-avatar-gradient-3">
                <span>L</span>
              </div>
              <div className="about-member-info">
                <p className="about-member-name">Đào Thị Hoàng Ly</p>
                <span className="about-member-role">Giáo viên Hóa học</span>
              </div>
              <span className="about-member-emoji">👩‍🏫</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer decorative */}
      <div className="about-footer">
        <div className="about-footer-icons">
          <span>🔬</span>
          <span>⚗️</span>
          <span>🧪</span>
          <span>⚛️</span>
          <span>🧬</span>
        </div>
        <p className="about-footer-text">Được xây dựng với ❤️ cho việc học Hóa học</p>
      </div>
    </div>
  );
}
