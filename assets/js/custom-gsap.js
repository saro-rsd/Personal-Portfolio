(function ($) {
    "use strict";

    if ($("#smooth-wrapper").length && $("#smooth-content").length) {
        gsap.registerPlugin(
            ScrollTrigger,
            ScrollSmoother,
            ScrollToPlugin,
            SplitText,
        );
        gsap.config({ nullTargetWarn: false });
        ScrollSmoother.create({
            smoothTouch: 0.2,
            smooth: 4,
            effects: true,
            normalizeScroll: false,
            ignoreMobileResize: true,
        });
    }

    if ($(window).width() > 576 && $(".tw-char-animation").length > 0) {
        gsap.utils.toArray(".tw-char-animation").forEach((el) => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: el,
                    start: "top 90%",
                    end: "bottom 60%",
                    scrub: false,
                    toggleActions: "play none none none",
                },
            });
            const split = new SplitText(el, { type: "chars, words" });
            gsap.set(el, { perspective: 300 });
            tl.from(split.chars, {
                duration: 1,
                delay: 0.5,
                x: 100,
                autoAlpha: 0,
                stagger: 0.05,
            });
        });
    }

    $(".tw-itm-title").each(function (index, el) {
        el.split = new SplitText(el, {
            type: "lines,words,chars",
            linesClass: "split-line",
        });
        if ($(el).hasClass("tw-itm-anim")) {
            gsap.set(el.split.chars, { opacity: 0.3, x: "-7" });
        }
        el.anim = gsap.to(el.split.chars, {
            scrollTrigger: {
                trigger: el,
                start: "top 92%",
                end: "top 60%",
                scrub: 1,
            },
            x: "0",
            y: "0",
            opacity: 1,
            duration: 0.7,
            stagger: 0.2,
        });
    });

    $(".tw-hover-btn").on("mouseenter mouseout", function (e) {
        const pos = {
            top: e.pageY - $(this).offset().top,
            left: e.pageX - $(this).offset().left,
        };
        $(this).find(".tw-hover-btn-circle-dot, .tw-btn-circle-dot").css(pos);
    });

    const hoverBtns = gsap.utils.toArray(".tw-hover-btn-wrapper");
    const hoverBtnItems = gsap.utils.toArray(".tw-hover-btn-item");
    hoverBtns.forEach((btn, i) => {
        $(btn).on("mousemove", function (e) {
            const $btn = $(btn);
            const relX = e.pageX - $btn.offset().left;
            const relY = e.pageY - $btn.offset().top;
            gsap.to(hoverBtnItems[i], {
                duration: 1,
                x: ((relX - $btn.width() / 2) / $btn.width()) * 60,
                y: ((relY - $btn.height() / 2) / $btn.height()) * 60,
                ease: "power2.out",
            });
        });
        $(btn).on("mouseleave", function () {
            gsap.to(hoverBtnItems[i], {
                duration: 1,
                x: 0,
                y: 0,
                ease: "power2.out",
            });
        });
    });

    document.addEventListener("DOMContentLoaded", () => {
        const initialClipPaths = [
            "polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%)",
            "polygon(33.33% 0%, 33.33% 0%, 33.33% 0%, 33.33% 0%)",
            "polygon(65.66% 0%, 66.66% 0%, 66.66% 0%, 66.66% 0%)",
            "polygon(0% 33.33%, 0% 33.33%, 0% 33.33%, 0% 33.33%)",
            "polygon(33.33% 33.33%, 33.33% 33.33%, 33.33% 33.33%, 33.33% 33.33%)",
            "polygon(65.66% 33.33%, 66.66% 33.33%, 66.66% 33.33%, 66.66% 33.33%)",
            "polygon(0% 66.66%, 0% 66.66%, 0% 66.66%, 0% 66.66%)",
            "polygon(33.33% 66.66%, 33.33% 66.66%, 33.33% 66.66%, 33.33% 66.66%)",
            "polygon(65.66% 66.66%, 66.66% 66.66%, 66.66% 66.66%, 66.66% 66.66%)",
        ];
        const finalClipPaths = [
            "polygon(0% 0%, 34.33% 0%, 34.33% 34.33%, 0% 34.33%)",
            "polygon(32.33% 0%, 66.66% 0%, 66.66% 33.33%, 33.33% 34.33%)",
            "polygon(65.66% 0%, 100% 0%, 100% 33.33%, 65.66% 34.33%)",
            "polygon(0% 33.33%, 33.33% 33.33%, 33.33% 66.66%, 0% 66.66%)",
            "polygon(30.33% 33.33%, 66.66% 33.33%, 66.66% 66.66%, 33.33% 66.66%)",
            "polygon(65.66% 33.33%, 100% 32.33%, 100% 66.66%, 65.66% 66.66%)",
            "polygon(0% 65.66%, 33.33% 66.66%, 33.33% 100%, 0% 100%)",
            "polygon(30.33% 66.66%, 66.66% 65.66%, 66.66% 100%, 33.33% 100%)",
            "polygon(65.66% 66.66%, 100% 65.66%, 100% 100%, 65.66% 100%)",
        ];
        const order = [
            [".mask-1"],
            [".mask-2", ".mask-4"],
            [".mask-3", ".mask-5", ".mask-7"],
            [".mask-6", ".mask-8"],
            [".mask-9"],
        ];

        document.querySelectorAll(".tw-clip-anim").forEach((wrapper) => {
            const img = wrapper.querySelector(".tw-anim-img[data-animate='true']");
            if (!img) return;
            for (let i = 0; i < 9; i++) {
                const mask = document.createElement("div");
                mask.className = `mask mask-${i + 1}`;
                Object.assign(mask.style, {
                    backgroundImage: `url(${img.src})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "absolute",
                    inset: "0",
                });
                wrapper.appendChild(mask);
            }
        });

        gsap.utils.toArray(".tw-clip-anim").forEach((wrapper) => {
            const masks = wrapper.querySelectorAll(".mask");
            if (!masks.length) return;
            gsap.set(masks, { clipPath: (i) => initialClipPaths[i] });
            const tl = gsap.timeline({
                scrollTrigger: { trigger: wrapper, start: "top 75%" },
            });
            order.forEach((targets, i) => {
                const els = targets
                    .map((c) => wrapper.querySelector(c))
                    .filter(Boolean);
                if (!els.length) return;
                tl.to(
                    els,
                    {
                        clipPath: (j, el) => finalClipPaths[Array.from(masks).indexOf(el)],
                        duration: 1,
                        ease: "power4.out",
                        stagger: 0.1,
                    },
                    i * 0.125,
                );
            });
        });
    });

    gsap.to(".portfolio-three-shape", {
        scrollTrigger: {
            trigger: ".portfolio-three-area",
            start: "top center-=200",
            pin: ".portfolio-three-shape",
            end: "bottom bottom-=200",
            pinSpacing: false,
            scrub: 1,
        },
    });
})(jQuery);