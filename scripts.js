// 监听滚动进行元素出现的动画呈现
document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 读取是否有自定义延迟
                const delay = entry.target.style.getPropertyValue('--delay') || '0ms';
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, parseInt(delay));
                
                // 触发后不需要再监听了（可选，或者保留反复触发）
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // 元素露出15%即可触发
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // 为卡片增加一些鼠标追踪流光效果 (高级毛玻璃效果补充)
    const glassPanels = document.querySelectorAll('.glass-panel');
    glassPanels.forEach(panel => {
        panel.addEventListener('mousemove', e => {
            const rect = panel.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            panel.style.setProperty('--mouse-x', `${x}px`);
            panel.style.setProperty('--mouse-y', `${y}px`);
        });
    });
});
