/* KeToan Cloud – shared interactions */
"use strict";

const hasGSAP = Boolean(window.gsap && window.ScrollTrigger);

if (hasGSAP) {
  gsap.registerPlugin(ScrollTrigger);

  const presets = {
    "fade-up": { y: 34, opacity: 0 },
    "fade-down": { y: -28, opacity: 0 },
    "zoom-in": { scale: .92, opacity: 0 },
    "slide-left": { x: 42, opacity: 0 },
    "slide-right": { x: -42, opacity: 0 }
  };

  document.querySelectorAll("[data-gsap]").forEach((element) => {
    const from = presets[element.dataset.gsap] || presets["fade-up"];
    const delay = Number.parseFloat(element.dataset.delay || "0");
    gsap.fromTo(element, from, {
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      duration: .72,
      delay,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 90%", once: true }
    });
  });

  const staggerGroup = (selector, stagger = .08) => {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;
    gsap.fromTo(elements, { y: 24, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: .6,
      stagger,
      ease: "power3.out",
      scrollTrigger: { trigger: elements[0].parentElement, start: "top 86%", once: true }
    });
  };

  staggerGroup(".about-card");
  staggerGroup(".feat-card", .06);
  staggerGroup(".pricing-v5-card", .08);
  staggerGroup(".tn-card", .06);
  staggerGroup(".news-card", .07);
  staggerGroup(".detail-benefits li", .07);
  staggerGroup(".detail-steps li", .07);
}

/* Counters work with or without animation libraries. */
document.querySelectorAll(".stat-num[data-count]").forEach((element) => {
  const target = Number.parseInt(element.dataset.count, 10);
  const format = (value) => target >= 1000 ? value.toLocaleString("vi-VN") : String(value);

  if (!hasGSAP) {
    element.textContent = format(target);
    return;
  }

  ScrollTrigger.create({
    trigger: element,
    start: "top 90%",
    once: true,
    onEnter() {
      const state = { value: 0 };
      gsap.to(state, {
        value: target,
        duration: 1.35,
        ease: "power2.out",
        onUpdate: () => { element.textContent = format(Math.round(state.value)); }
      });
    }
  });
});

/* Hero chart bars on legacy inner components. */
document.querySelectorAll(".phone-chart .bar").forEach((bar, index) => {
  window.setTimeout(() => {
    bar.style.height = bar.style.getPropertyValue("--h") || "40px";
  }, 520 + index * 70);
});

/* Marquee pause. */
const marquee = document.querySelector(".marquee-track");
if (marquee) {
  marquee.addEventListener("mouseenter", () => { marquee.style.animationPlayState = "paused"; });
  marquee.addEventListener("mouseleave", () => { marquee.style.animationPlayState = "running"; });
}

/* News filter. */
document.querySelectorAll(".filter-btn[data-cat]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn[data-cat]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.cat;

    document.querySelectorAll(".news-card").forEach((card) => {
      const visible = !category || category === "all" || card.dataset.cat === category;
      card.style.display = visible ? "flex" : "none";
    });
  });
});

/* Pricing billing cycle switcher (1 tháng / 6 tháng / 1 năm). */
const pricingCycleTabs = document.querySelectorAll("[data-pricing-cycle]");
if (pricingCycleTabs.length) {
  const PRICING_PLANS = {
    "1m": {
      amount: "199.000",
      unit: "/ 1 tháng",
      caption: "Thanh toán linh hoạt theo tháng · Bao gồm 1 tuần dùng thử",
      badge: "PHỔ BIẾN NHẤT",
      cta: "Đăng ký gói 1 tháng",
      oldPrice: "",
      saveText: ""
    },
    "6m": {
      amount: "999.000",
      unit: "/ 6 tháng",
      caption: "Chỉ 166.500 đ / tháng · Bao gồm 1 tuần dùng thử",
      badge: "TIẾT KIỆM 16%",
      cta: "Đăng ký gói 6 tháng",
      oldPrice: "1.194.000 đ",
      saveText: "Tiết kiệm 195.000 đ"
    },
    "1y": {
      amount: "1.499.000",
      unit: "/ 1 năm",
      caption: "Chỉ ~125.000 đ / tháng · Bao gồm 1 tuần dùng thử",
      badge: "TIẾT KIỆM NHẤT · -37%",
      cta: "Đăng ký gói 1 năm",
      oldPrice: "2.388.000 đ",
      saveText: "Tiết kiệm 889.000 đ"
    }
  };

  const amountEl = document.getElementById("pricingProAmount");
  const unitEl = document.getElementById("pricingProUnit");
  const captionEl = document.getElementById("pricingProCaption");
  const badgeSpan = document.querySelector("#pricingProBadge span");
  const ctaSpan = document.querySelector("#pricingProCta span");
  const compareRow = document.getElementById("pricingCompareRow");
  const oldPriceEl = document.getElementById("pricingOldPrice");
  const savePillEl = document.getElementById("pricingSavePill");

  const applyPricingCycle = (cycle) => {
    const plan = PRICING_PLANS[cycle] || PRICING_PLANS["1m"];

    pricingCycleTabs.forEach((tab) => {
      const isActive = tab.dataset.pricingCycle === cycle;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    if (amountEl) {
      amountEl.classList.add("is-updating");
      window.setTimeout(() => {
        amountEl.innerHTML = `${plan.amount} <span class="pricing-v5-currency">đ</span>`;
        amountEl.classList.remove("is-updating");
      }, 90);
    }
    if (unitEl) unitEl.textContent = plan.unit;
    if (captionEl) captionEl.textContent = plan.caption;
    if (badgeSpan) badgeSpan.textContent = plan.badge;
    if (ctaSpan) ctaSpan.textContent = plan.cta;

    if (compareRow) {
      if (plan.oldPrice) {
        compareRow.hidden = false;
        if (oldPriceEl) oldPriceEl.textContent = plan.oldPrice;
        if (savePillEl) savePillEl.textContent = plan.saveText;
      } else {
        compareRow.hidden = true;
      }
    }
  };

  pricingCycleTabs.forEach((tab) => {
    tab.addEventListener("click", () => applyPricingCycle(tab.dataset.pricingCycle));
  });
}

/* Support 24/7: quick copy phone number buttons. */
document.querySelectorAll("[data-copy-phone]").forEach((button) => {
  button.addEventListener("click", async () => {
    const phone = button.dataset.copyPhone || "";
    const label = button.querySelector("span");
    const defaultText = label ? label.textContent : "Sao chép";
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(phone);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = phone;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      button.classList.add("is-copied");
      if (label) label.textContent = "Đã sao chép";
      window.setTimeout(() => {
        button.classList.remove("is-copied");
        if (label) label.textContent = defaultText;
      }, 1800);
    } catch (err) {
      console.error("Copy phone failed:", err);
    }
  });
});

/* FAQ accordion (single-open smooth toggle). */
const faqItems = document.querySelectorAll(".faq-v5-item");
if (faqItems.length) {
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-v5-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".faq-v5-trigger");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* Hộ kinh doanh (TT152) interactive screen preview switcher. */
const hkdTabs = document.querySelectorAll("[data-hkd-tab]");
if (hkdTabs.length) {
  const HKD_VIEWS = {
    tax: {
      src: "assets/guides/hkd-thue-01-cnkd.png",
      alt: "Màn hình Thuế và Bộ sổ Hộ kinh doanh Mẫu 01/CNKD trên kế toán ONE",
      label: "app.ketoan.one · Thuế & Bộ sổ Hộ kinh doanh (TT152)"
    },
    overview: {
      src: "assets/guides/hkd-tong-quan.png",
      alt: "Màn hình Tổng quan hộ kinh doanh trên kế toán ONE",
      label: "app.ketoan.one · Tổng quan Hộ kinh doanh (TT152)"
    },
    setup: {
      src: "assets/guides/hkd-khoi-tao.png",
      alt: "Màn hình khởi tạo hồ sơ Hộ kinh doanh TT152 trên kế toán ONE",
      label: "app.ketoan.one · Khởi tạo hồ sơ Hộ kinh doanh"
    }
  };
  const hkdImg = document.getElementById("hkdPreviewImg");
  const hkdLabel = document.getElementById("hkdWindowLabel");

  hkdTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const view = HKD_VIEWS[tab.dataset.hkdTab] || HKD_VIEWS.tax;
      hkdTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      if (hkdImg) {
        hkdImg.src = view.src;
        hkdImg.alt = view.alt;
      }
      if (hkdLabel) hkdLabel.textContent = view.label;
    });
  });
}

console.info("KeToan Cloud UI loaded");
