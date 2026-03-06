document.addEventListener('DOMContentLoaded', () => {
    // 1. Time Update
    const timeDisplay = document.getElementById('currentTime');
    const updateTime = () => {
        const now = new Date();
        const options = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
        timeDisplay.textContent = 'Last Updated: ' + now.toLocaleString('ko-KR', options);
    };
    updateTime();
    setInterval(updateTime, 1000);

    // 2. Live API Data Fetching (Option 1: Exchange Rates & Commodities)
    const fetchMarketData = async () => {
        try {
            // Option 1: Live Exchange Rate API (exchangerate-api)
            const exRes = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
            const exData = await exRes.json();
            const krw = exData.rates.KRW;
            const diffKRW = ((krw - 1480) / 1480 * 100).toFixed(1); // Mock diff calculation
            const krwTrend = diffKRW >= 0 ? `<span class="trend up">+${diffKRW}% ▲</span>` : `<span class="trend down">${diffKRW}% ▼</span>`;
            document.getElementById('kpi-exchange').innerHTML = `${krw.toLocaleString('ko-KR', { minimumFractionDigits: 2 })} ${krwTrend}`;

            // Simulation for Commodities (Due to paid limits of LME API, we simulate live ticker fluctuations based on realistic baselines)
            const baseCopper = 9850;
            const baseAluminum = 2450;
            const baseWti = 85.20;

            const liveCopper = baseCopper + (Math.random() * 10 - 5);
            const liveAluminum = baseAluminum + (Math.random() * 4 - 2);
            const liveWti = baseWti + (Math.random() * 0.4 - 0.2);

            const formatMoney = (val) => '$' + val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

            document.getElementById('kpi-copper').innerHTML = `${formatMoney(liveCopper)} <span class="trend up">+1.2% ▲</span>`;
            document.getElementById('kpi-aluminum').innerHTML = `${formatMoney(liveAluminum)} <span class="trend neutral">0.0% -</span>`;
            document.getElementById('kpi-wti').innerHTML = `${formatMoney(liveWti)} <span class="trend down">-0.8% ▼</span>`;

        } catch (error) {
            console.error('Error fetching market data:', error);
            document.getElementById('kpi-exchange').innerHTML = `1,485.50 (API 에러)`;
        }
    };

    // 3. Web Scraping AI Bot (Option 3: RSS to JSON Proxy)
    const fetchLiveNews = async () => {
        try {
            const query = encodeURIComponent('물류 OR 환율 OR 반도체 공급망');
            const rssUrl = `https://news.google.com/rss/search?q=${query}&hl=ko&gl=KR&ceid=KR:ko`;

            // Using rss2json which is much more reliable for parsing XML to JSON and bypassing CORS
            const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;

            const res = await fetch(apiUrl);

            if (!res.ok) throw new Error("API Network Error");
            const data = await res.json();

            if (data.status !== "ok") throw new Error("RSS Parse Error");

            const items = data.items;

            const newsList = document.getElementById('news-list');
            newsList.innerHTML = ''; // Clear loading

            // Get top 4 news and apply "AI Keyword Extraction" logic
            for (let i = 0; i < 4; i++) {
                if (!items[i]) break;
                const title = items[i].title;

                // AI Keyword Extraction Mock
                let keyword = '업계동향';
                let keywordStyle = 'background: rgba(255, 255, 255, 0.1); color: var(--text-muted);';

                if (title.includes('물류') || title.includes('해운') || title.includes('운하') || title.includes('선박') || title.includes('공급망')) {
                    keyword = '물류/공급망';
                    keywordStyle = 'background: rgba(239, 68, 68, 0.2); color: var(--down-color);';
                } else if (title.includes('환율') || title.includes('달러') || title.includes('금리')) {
                    keyword = '거시경제';
                } else if (title.includes('반도체') || title.includes('삼성') || title.includes('소부장')) {
                    keyword = '반도체 뉴스';
                }

                const li = document.createElement('li');
                li.innerHTML = `
                    <a href="${items[i].link}" target="_blank" rel="noopener noreferrer">
                        <span class="news-keyword" style="${keywordStyle}">${keyword}</span>
                        <span class="news-title">${title.replace(/ - [^-]+$/, '')}</span>
                    </a>
                `;
                newsList.appendChild(li);
            }
        } catch (error) {
            console.error('Error scraping news:', error);
            document.getElementById('news-list').innerHTML = `<li><span class="news-keyword" style="background: rgba(239, 68, 68, 0.2); color: var(--down-color);">에러</span> <span class="news-title">실시간(RSS) 검색 뉴스 서버 점검중입니다.<br/><span style="font-size:0.8rem; color:#94a3b8;">${error.message}</span></span></li>`;
        }
    };

    fetchMarketData();
    setInterval(fetchMarketData, 5000); // 5초마다 환율 및 원자재 API 갱신
    fetchLiveNews();

    // 4. Chart.js Setup
    const labels = ['Dec', 'Week 2', 'Week 3', 'Week 4', 'Jan', 'Week 2', 'Week 3', 'Week 4', 'Feb', 'Week 2', 'Week 3', 'Week 4', 'Mar'];
    const dataExchange = [1350, 1355, 1380, 1375, 1400, 1420, 1415, 1440, 1450, 1465, 1470, 1480, 1485.5];
    const dataCopper = [8500, 8600, 8550, 8700, 8900, 9100, 9050, 9200, 9400, 9600, 9550, 9700, 9850];
    const dataAluminum = [2300, 2350, 2320, 2380, 2400, 2450, 2420, 2480, 2500, 2450, 2400, 2420, 2450];
    const dataCombinedMat = dataCopper.map((c, i) => c + dataAluminum[i]);

    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                titleColor: '#f1f5f9', bodyColor: '#cbd5e1',
                borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1,
                padding: 12, boxPadding: 6
            }
        },
        scales: {
            x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { size: 10 } } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { size: 10 } } }
        }
    };

    const createGradient = (ctx, colorStr) => {
        const grad = ctx.createLinearGradient(0, 0, 0, 200);
        grad.addColorStop(0, colorStr.replace('1)', '0.3)'));
        grad.addColorStop(1, colorStr.replace('1)', '0.0)'));
        return grad;
    };

    // 1. Overall Combined Chart (Mixed: Exchange vs Materials)
    const ctxOverall = document.getElementById('trendChartOverall').getContext('2d');
    new Chart(ctxOverall, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: '원자재 합계 (USD)',
                    data: dataCombinedMat,
                    borderColor: '#c084fc', // Bright Purple
                    backgroundColor: createGradient(ctxOverall, 'rgba(192, 132, 252, 0.45)'),
                    borderWidth: 2,
                    pointBackgroundColor: '#c084fc',
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.4,
                    yAxisID: 'y'
                },
                {
                    label: 'USD/KRW 환율',
                    data: dataExchange,
                    borderColor: '#34d399', // Bright Mint/Emerald
                    backgroundColor: createGradient(ctxOverall, 'rgba(52, 211, 153, 0.35)'),
                    borderWidth: 2,
                    pointBackgroundColor: '#34d399',
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.4,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            ...commonOptions,
            interaction: { mode: 'index', intersect: false },
            plugins: {
                ...commonOptions.plugins,
                legend: {
                    display: true,
                    position: 'top',
                    labels: { color: '#f1f5f9', font: { size: 12, family: "'Inter', sans-serif" }, padding: 15 }
                }
            },
            scales: {
                x: commonOptions.scales.x,
                y: { type: 'linear', display: true, position: 'left', grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#c084fc' }, title: { display: true, text: '원자재 합계 ($)', color: '#c084fc' } },
                y1: { type: 'linear', display: true, position: 'right', grid: { drawOnChartArea: false }, ticks: { color: '#34d399' }, title: { display: true, text: '환율 (KRW)', color: '#34d399' } }
            }
        }
    });

    // 2. Exchange Rate Chart
    const ctxExchange = document.getElementById('trendChartExchange').getContext('2d');
    new Chart(ctxExchange, {
        type: 'line',
        data: { labels: labels, datasets: [{ label: '환율 (KRW)', data: dataExchange, borderColor: '#3b82f6', backgroundColor: createGradient(ctxExchange, 'rgba(59, 130, 246, 1)'), borderWidth: 2, pointRadius: 2, fill: true, tension: 0.4 }] },
        options: { ...commonOptions, plugins: { ...commonOptions.plugins, title: { display: true, text: 'USD/KRW 환율', color: '#3b82f6' } } }
    });

    // 3. Combined Materials Chart
    const ctxCombinedMat = document.getElementById('trendChartCombinedMat').getContext('2d');
    new Chart(ctxCombinedMat, {
        type: 'line',
        data: { labels: labels, datasets: [{ label: '원자재 합계 (USD)', data: dataCombinedMat, borderColor: '#8b5cf6', backgroundColor: createGradient(ctxCombinedMat, 'rgba(139, 92, 246, 1)'), borderWidth: 2, pointRadius: 2, fill: true, tension: 0.4 }] },
        options: { ...commonOptions, plugins: { ...commonOptions.plugins, title: { display: true, text: '원자재 합계 (Cu + Al)', color: '#8b5cf6' } } }
    });

    // 4. Copper Chart
    const ctxCopper = document.getElementById('trendChartCopper').getContext('2d');
    new Chart(ctxCopper, {
        type: 'line',
        data: { labels: labels, datasets: [{ label: '구리 (USD)', data: dataCopper, borderColor: '#f59e0b', backgroundColor: createGradient(ctxCopper, 'rgba(245, 158, 11, 1)'), borderWidth: 2, pointRadius: 2, fill: true, tension: 0.4 }] },
        options: { ...commonOptions, plugins: { ...commonOptions.plugins, title: { display: true, text: '구리 (Copper)', color: '#f59e0b' } } }
    });

    // 5. Aluminum Chart
    const ctxAluminum = document.getElementById('trendChartAluminum').getContext('2d');
    new Chart(ctxAluminum, {
        type: 'line',
        data: { labels: labels, datasets: [{ label: '알루미늄 (USD)', data: dataAluminum, borderColor: '#10b981', backgroundColor: createGradient(ctxAluminum, 'rgba(16, 185, 129, 1)'), borderWidth: 2, pointRadius: 2, fill: true, tension: 0.4 }] },
        options: { ...commonOptions, plugins: { ...commonOptions.plugins, title: { display: true, text: '알루미늄 (Aluminum)', color: '#10b981' } } }
    });
});
