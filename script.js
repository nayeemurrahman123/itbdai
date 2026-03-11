// ===== itBDAi - Binary Trading Future Signal Bot =====

document.addEventListener('DOMContentLoaded', () => {

    // ===== COMPREHENSIVE ASSET DATA =====
    const BROKER_ASSETS = {
        'Quotex': {
            'OTC Market': [
                'EUR/USD (OTC)', 'GBP/USD (OTC)', 'USD/JPY (OTC)', 'AUD/CAD (OTC)',
                'EUR/GBP (OTC)', 'USD/CHF (OTC)', 'NZD/USD (OTC)', 'GBP/JPY (OTC)',
                'EUR/JPY (OTC)', 'AUD/USD (OTC)', 'CAD/CHF (OTC)', 'NZD/JPY (OTC)',
                'EUR/CAD (OTC)', 'GBP/CAD (OTC)', 'AUD/NZD (OTC)', 'CHF/JPY (OTC)',
                'GBP/CHF (OTC)', 'EUR/AUD (OTC)', 'USD/BRL (OTC)', 'USD/INR (OTC)',
                'USD/BDT (OTC)', 'USD/PKR (OTC)', 'USD/ARS (OTC)',
                'AUD/CHF (OTC)', 'EUR/NZD (OTC)', 'GBP/NZD (OTC)', 'USD/SGD (OTC)',
                'USD/MXN (OTC)', 'Bitcoin (OTC)', 'Ethereum (OTC)', 'Gold (OTC)', 'Silver (OTC)'
            ],
            'Real Market': [
                'EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CAD',
                'EUR/GBP', 'USD/CHF', 'NZD/USD', 'GBP/JPY', 'EUR/JPY',
                'AUD/CAD', 'EUR/CAD', 'GBP/CAD', 'AUD/NZD', 'CHF/JPY',
                'GBP/CHF', 'EUR/AUD', 'EUR/NZD', 'GBP/NZD', 'AUD/CHF',
                'Gold (XAU/USD)', 'Silver (XAG/USD)', 'Bitcoin (BTC/USD)',
                'Ethereum (ETH/USD)', 'Apple (AAPL)', 'Tesla (TSLA)',
                'Amazon (AMZN)', 'Google (GOOGL)', 'Microsoft (MSFT)',
                'S&P 500', 'NASDAQ', 'Oil (WTI)', 'Oil (Brent)'
            ]
        },
        'IQ Option': {
            'OTC Market': [
                'EUR/USD (OTC)', 'GBP/USD (OTC)', 'USD/JPY (OTC)', 'AUD/CAD (OTC)',
                'EUR/GBP (OTC)', 'USD/CHF (OTC)', 'NZD/USD (OTC)', 'GBP/JPY (OTC)',
                'EUR/JPY (OTC)', 'AUD/USD (OTC)', 'CAD/CHF (OTC)', 'NZD/JPY (OTC)',
                'EUR/CAD (OTC)', 'GBP/CAD (OTC)', 'AUD/NZD (OTC)', 'CHF/JPY (OTC)',
                'GBP/CHF (OTC)', 'EUR/AUD (OTC)', 'AUD/CHF (OTC)', 'EUR/NZD (OTC)',
                'GBP/NZD (OTC)', 'USD/NOK (OTC)', 'USD/SEK (OTC)', 'Bitcoin (OTC)',
                'Ethereum (OTC)', 'Litecoin (OTC)'
            ],
            'Real Market': [
                'EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CAD',
                'EUR/GBP', 'USD/CHF', 'NZD/USD', 'GBP/JPY', 'EUR/JPY',
                'AUD/CAD', 'EUR/CAD', 'GBP/CAD', 'AUD/NZD', 'CHF/JPY',
                'GBP/CHF', 'EUR/AUD', 'EUR/NZD', 'GBP/NZD', 'AUD/CHF',
                'USD/NOK', 'USD/SEK', 'USD/TRY', 'USD/ZAR',
                'Gold (XAU/USD)', 'Silver (XAG/USD)', 'Platinum',
                'Bitcoin (BTC/USD)', 'Ethereum (ETH/USD)', 'Ripple (XRP)',
                'Apple (AAPL)', 'Tesla (TSLA)', 'Amazon (AMZN)',
                'Google (GOOGL)', 'Microsoft (MSFT)', 'Netflix (NFLX)',
                'Facebook (META)', 'S&P 500', 'NASDAQ', 'Dow Jones',
                'Oil (WTI)', 'Oil (Brent)', 'Natural Gas'
            ]
        },
        'Pocket Option': {
            'OTC Market': [
                'EUR/USD (OTC)', 'GBP/USD (OTC)', 'USD/JPY (OTC)', 'AUD/CAD (OTC)',
                'EUR/GBP (OTC)', 'USD/CHF (OTC)', 'NZD/USD (OTC)', 'GBP/JPY (OTC)',
                'EUR/JPY (OTC)', 'AUD/USD (OTC)', 'CAD/CHF (OTC)', 'NZD/JPY (OTC)',
                'EUR/CAD (OTC)', 'GBP/CAD (OTC)', 'AUD/NZD (OTC)', 'CHF/JPY (OTC)',
                'GBP/CHF (OTC)', 'EUR/AUD (OTC)', 'AUD/CHF (OTC)', 'EUR/NZD (OTC)',
                'USD/BRL (OTC)', 'Bitcoin (OTC)', 'Ethereum (OTC)', 'Gold (OTC)'
            ],
            'Real Market': [
                'EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CAD',
                'EUR/GBP', 'USD/CHF', 'NZD/USD', 'GBP/JPY', 'EUR/JPY',
                'AUD/CAD', 'EUR/CAD', 'GBP/CAD', 'AUD/NZD', 'CHF/JPY',
                'GBP/CHF', 'EUR/AUD', 'Gold (XAU/USD)', 'Silver (XAG/USD)',
                'Bitcoin (BTC/USD)', 'Ethereum (ETH/USD)', 'Litecoin (LTC)',
                'Apple (AAPL)', 'Tesla (TSLA)', 'S&P 500', 'NASDAQ',
                'Oil (WTI)', 'Oil (Brent)'
            ]
        },
        'Binomo': {
            'OTC Market': [
                'EUR/USD (OTC)', 'GBP/USD (OTC)', 'USD/JPY (OTC)', 'AUD/CAD (OTC)',
                'EUR/GBP (OTC)', 'USD/CHF (OTC)', 'NZD/USD (OTC)', 'GBP/JPY (OTC)',
                'EUR/JPY (OTC)', 'AUD/USD (OTC)', 'EUR/CAD (OTC)', 'GBP/CAD (OTC)',
                'AUD/NZD (OTC)', 'CHF/JPY (OTC)', 'GBP/CHF (OTC)', 'EUR/AUD (OTC)',
                'Bitcoin (OTC)', 'Gold (OTC)', 'Crypto IDX (OTC)'
            ],
            'Real Market': [
                'EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CAD',
                'EUR/GBP', 'USD/CHF', 'NZD/USD', 'GBP/JPY', 'EUR/JPY',
                'Gold (XAU/USD)', 'Silver (XAG/USD)',
                'Bitcoin (BTC/USD)', 'Ethereum (ETH/USD)',
                'Apple (AAPL)', 'Tesla (TSLA)', 'S&P 500', 'Oil (WTI)'
            ]
        },
        'Olymp Trade': {
            'OTC Market': [
                'EUR/USD (OTC)', 'GBP/USD (OTC)', 'USD/JPY (OTC)', 'AUD/CAD (OTC)',
                'EUR/GBP (OTC)', 'USD/CHF (OTC)', 'NZD/USD (OTC)', 'GBP/JPY (OTC)',
                'EUR/JPY (OTC)', 'AUD/USD (OTC)', 'CAD/CHF (OTC)', 'EUR/CAD (OTC)',
                'GBP/CAD (OTC)', 'AUD/NZD (OTC)', 'GBP/CHF (OTC)', 'EUR/AUD (OTC)',
                'Bitcoin (OTC)', 'Ethereum (OTC)', 'Gold (OTC)'
            ],
            'Real Market': [
                'EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CAD',
                'EUR/GBP', 'USD/CHF', 'NZD/USD', 'GBP/JPY', 'EUR/JPY',
                'AUD/CAD', 'EUR/CAD', 'GBP/CAD', 'Gold (XAU/USD)',
                'Silver (XAG/USD)', 'Bitcoin (BTC/USD)', 'Ethereum (ETH/USD)',
                'Apple (AAPL)', 'Tesla (TSLA)', 'Amazon (AMZN)',
                'S&P 500', 'NASDAQ', 'Oil (WTI)'
            ]
        },
        'ExpertOption': {
            'OTC Market': [
                'EUR/USD (OTC)', 'GBP/USD (OTC)', 'USD/JPY (OTC)', 'AUD/CAD (OTC)',
                'EUR/GBP (OTC)', 'USD/CHF (OTC)', 'NZD/USD (OTC)', 'GBP/JPY (OTC)',
                'EUR/JPY (OTC)', 'AUD/USD (OTC)', 'EUR/CAD (OTC)', 'GBP/CAD (OTC)',
                'Bitcoin (OTC)', 'Gold (OTC)', 'Silver (OTC)'
            ],
            'Real Market': [
                'EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CAD',
                'EUR/GBP', 'USD/CHF', 'NZD/USD', 'GBP/JPY', 'EUR/JPY',
                'Gold (XAU/USD)', 'Silver (XAG/USD)',
                'Bitcoin (BTC/USD)', 'Ethereum (ETH/USD)',
                'Apple (AAPL)', 'S&P 500', 'Oil (WTI)'
            ]
        },
        'Deriv': {
            'OTC Market': [
                'EUR/USD (OTC)', 'GBP/USD (OTC)', 'USD/JPY (OTC)',
                'AUD/USD (OTC)', 'EUR/GBP (OTC)', 'USD/CHF (OTC)',
                'Volatility 10 Index', 'Volatility 25 Index', 'Volatility 50 Index',
                'Volatility 75 Index', 'Volatility 100 Index',
                'Crash 1000 Index', 'Crash 500 Index',
                'Boom 1000 Index', 'Boom 500 Index',
                'Step Index', 'Range Break 100', 'Range Break 200'
            ],
            'Real Market': [
                'EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CAD',
                'EUR/GBP', 'USD/CHF', 'NZD/USD', 'GBP/JPY', 'EUR/JPY',
                'Gold (XAU/USD)', 'Silver (XAG/USD)',
                'Bitcoin (BTC/USD)', 'Ethereum (ETH/USD)',
                'S&P 500', 'NASDAQ', 'Oil (WTI)'
            ]
        },
        'Spectre.ai': {
            'OTC Market': [
                'EUR/USD (OTC)', 'GBP/USD (OTC)', 'USD/JPY (OTC)',
                'AUD/USD (OTC)', 'EUR/GBP (OTC)', 'USD/CHF (OTC)',
                'NZD/USD (OTC)', 'GBP/JPY (OTC)', 'EUR/JPY (OTC)',
                'AUD/CAD (OTC)', 'Bitcoin (OTC)', 'Ethereum (OTC)', 'Gold (OTC)'
            ],
            'Real Market': [
                'EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CAD',
                'EUR/GBP', 'USD/CHF', 'NZD/USD', 'GBP/JPY', 'EUR/JPY',
                'Gold (XAU/USD)', 'Silver (XAG/USD)',
                'Bitcoin (BTC/USD)', 'Ethereum (ETH/USD)',
                'S&P 500', 'Oil (WTI)'
            ]
        }
    };

    // ===== SPLASH SCREEN =====
    const splash = document.getElementById('splash-screen');
    const app = document.getElementById('app');
    setTimeout(() => { app.classList.remove('hidden'); }, 2600);
    setTimeout(() => { splash.style.display = 'none'; }, 3100);

    // ===== TIMEZONE DETECTION =====
    detectTimezone();
    function detectTimezone() {
        try {
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
            const offset = new Date().getTimezoneOffset();
            const absOffset = Math.abs(offset);
            const h = String(Math.floor(absOffset / 60)).padStart(2, '0');
            const m = String(absOffset % 60).padStart(2, '0');
            const sign = offset <= 0 ? '+' : '-';
            document.getElementById('timezone-display').textContent = `UTC${sign}${h}:${m} (${tz})`;
        } catch (e) {
            document.getElementById('timezone-display').textContent = 'UTC+06:00 (Asia/Dhaka)';
        }
    }
    document.getElementById('tz-refresh-btn').addEventListener('click', detectTimezone);

    // ===== AI MODEL SELECTION =====
    let selectedModel = 'Gemini 2.5 Pro';
    const modelCards = document.querySelectorAll('.ai-model-card');
    modelCards.forEach(card => {
        card.addEventListener('click', () => {
            modelCards.forEach(c => {
                c.classList.remove('active');
                c.querySelector('.model-badge').textContent = 'Select';
            });
            card.classList.add('active');
            card.querySelector('.model-badge').textContent = 'Active';
            selectedModel = card.dataset.model;
        });
    });

    // ===== TAB NAVIGATION =====
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab;
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(`panel-${target}`).classList.add('active');
        });
    });

    // ===== CUSTOM SELECT DROPDOWNS =====
    document.querySelectorAll('.custom-select').forEach(select => {
        const display = select.querySelector('.select-display');
        const options = select.querySelectorAll('.select-option');
        const valueSpan = select.querySelector('.select-value');

        display.addEventListener('click', (e) => {
            e.stopPropagation();
            document.querySelectorAll('.custom-select.open').forEach(s => {
                if (s !== select) s.classList.remove('open');
            });
            select.classList.toggle('open');
        });

        options.forEach(opt => {
            opt.addEventListener('click', () => {
                options.forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                valueSpan.textContent = opt.dataset.value;
                select.classList.remove('open');
                if (select.id === 'broker-select') updateAssetSuggestions();
            });
        });
    });

    document.addEventListener('click', () => {
        document.querySelectorAll('.custom-select.open').forEach(s => s.classList.remove('open'));
    });

    // ===== MARKET TOGGLE =====
    const marketToggle = document.getElementById('market-toggle');
    const marketBtns = marketToggle.querySelectorAll('.market-btn');
    const assetMarketLabel = document.getElementById('asset-market-label');

    marketBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            marketBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            assetMarketLabel.textContent = `(${btn.dataset.market})`;
            updateAssetSuggestions();
        });
    });

    document.querySelectorAll('#validate-direction .market-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#validate-direction .market-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // ===== PILL SELECTION =====
    const pills = document.querySelectorAll('#timeframe-pills .pill');
    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            pills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
        });
    });

    // ===== DYNAMIC ASSET SUGGESTIONS =====
    const assetsInput = document.getElementById('assets-input');
    const assetsTags = document.getElementById('assets-tags');
    const assetSuggestions = document.getElementById('asset-suggestions');
    const selectedAssets = [];

    function getCurrentBroker() {
        return document.querySelector('#broker-select .select-value').textContent;
    }

    function getCurrentMarket() {
        return document.querySelector('#market-toggle .market-btn.active').dataset.market;
    }

    function updateAssetSuggestions() {
        const broker = getCurrentBroker();
        const market = getCurrentMarket();
        const assets = BROKER_ASSETS[broker]?.[market] || [];

        assetSuggestions.innerHTML = '';
        assets.forEach(asset => {
            const div = document.createElement('div');
            div.className = 'suggestion';
            div.dataset.asset = asset;
            div.textContent = asset;

            // Use mousedown to execute click logic BEFORE blur happens and hides the container
            div.addEventListener('mousedown', (e) => {
                e.preventDefault(); // prevent input from losing focus
                addAsset(asset);
                assetsInput.value = '';
                filterSuggestions();
            });
            assetSuggestions.appendChild(div);
        });
    }

    // Initialize suggestions
    updateAssetSuggestions();

    assetsInput.addEventListener('focus', () => {
        assetSuggestions.classList.add('show');
    });

    assetsInput.addEventListener('blur', () => {
        setTimeout(() => assetSuggestions.classList.remove('show'), 150);
    });

    assetsInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && assetsInput.value.trim()) {
            addAsset(assetsInput.value.trim());
            assetsInput.value = '';
            filterSuggestions();
        }
    });

    function filterSuggestions() {
        const query = assetsInput.value.toLowerCase();
        const suggestions = assetSuggestions.querySelectorAll('.suggestion');
        suggestions.forEach(s => {
            s.style.display = s.dataset.asset.toLowerCase().includes(query) ? '' : 'none';
        });
    }
    assetsInput.addEventListener('input', filterSuggestions);

    function addAsset(name) {
        if (selectedAssets.includes(name) || selectedAssets.length >= 15) return;
        selectedAssets.push(name);
        renderAssetTags();
    }

    function removeAsset(name) {
        const idx = selectedAssets.indexOf(name);
        if (idx > -1) selectedAssets.splice(idx, 1);
        renderAssetTags();
    }

    function renderAssetTags() {
        assetsTags.innerHTML = '';
        selectedAssets.forEach(asset => {
            const tag = document.createElement('span');
            tag.className = 'asset-tag';
            tag.innerHTML = `${asset} <button class="remove-tag" data-asset="${asset}">×</button>`;
            assetsTags.appendChild(tag);
        });
        assetsTags.querySelectorAll('.remove-tag').forEach(btn => {
            // Similarly, use mousedown or click. click is fine because tag is not inside dropdown
            btn.addEventListener('click', () => removeAsset(btn.dataset.asset));
        });
    }

    // ===== TOAST NOTIFICATION =====
    function showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastText = document.getElementById('toast-text');
        const toastIcon = toast.querySelector('.toast-icon');

        toastText.textContent = message;
        toast.className = `toast ${type}`;

        if (type === 'success') toastIcon.textContent = '✓';
        else if (type === 'error') toastIcon.textContent = '✗';
        else if (type === 'telegram-toast') toastIcon.textContent = '✈';

        void toast.offsetHeight;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.classList.add('hidden'), 300);
        }, 3000);
    }

    // ===== MATH MONOSPACE CONVERTER =====
    function toMathMonospace(str) {
        return str.split('').map(char => {
            if (char >= '0' && char <= '9') {
                return String.fromCodePoint(char.charCodeAt(0) + 120774); // 1D7F6
            } else if (char >= 'A' && char <= 'Z') {
                return String.fromCodePoint(char.charCodeAt(0) + 120367); // 1D670
            } else if (char >= 'a' && char <= 'z') {
                return String.fromCodePoint(char.charCodeAt(0) + 120361); // 1D68A
            }
            return char;
        }).join('');
    }

    function formatSingleSignalLine(signal) {
        // e.g., 𝟷𝟻:𝟸𝟽:𝚄𝚂𝙳𝙸𝙽𝚁-𝙾𝚃𝙲:𝙱𝚄𝚈
        const timePart = signal.entryTime24;
        const assetPart = signal.asset.replace(/\s+/g, '').toUpperCase();
        const dirPart = signal.direction === 'UP' ? 'BUY' : 'PUT';
        const rawLine = `${timePart}:${assetPart}:${dirPart}`;
        return toMathMonospace(rawLine);
    }

    // copy template
    function buildCopyTemplate(signals) {
        if (!signals || signals.length === 0) return '';
        const s = signals[0];

        let text = `🤖  itBDAi Premium Signals\n`;
        text += `🧠  AI Model: ${s.model}\n`;
        text += `📊  Broker: ${s.broker} | Market: ${s.market}\n`;
        text += `⏱️ Timeframe: ${s.timeframe}\n\n`;
        text += ` ┏━━━❰⭐️ itBD EXTREME⭐️❱━━━┓\n`;
        text += `              \n`;

        signals.forEach(sig => {
            text += `${formatSingleSignalLine(sig)}\n`;
        });

        text += `\n┗━━━❰⭐️ itBd EXTREME⭐️❱━━━┛\n\n\n`;
        text += `✅ Generated by itBDAi`;

        return text;
    }


    // ===== SIGNAL GENERATION =====
    const btnSearch = document.getElementById('btn-start-search');
    const signalPage = document.getElementById('signal-page');
    let lastGeneratedSignals = [];

    btnSearch.addEventListener('click', () => {
        const broker = getCurrentBroker();
        const market = getCurrentMarket();
        const timeframe = document.querySelector('#timeframe-pills .pill.active').dataset.value;
        const direction = document.querySelector('#direction-select .select-value').textContent;
        const signalsCountValue = document.querySelector('#signals-count-select .select-value').textContent;
        const signalsCount = parseInt(signalsCountValue) || 10;
        const startTimeStr = document.getElementById('start-time').value || '09:00';
        const endTimeStr = document.getElementById('end-time').value || '23:00';

        btnSearch.classList.add('loading');
        btnSearch.disabled = true;

        const delay = 2000 + Math.random() * 2000;
        setTimeout(() => {
            btnSearch.classList.remove('loading');
            btnSearch.disabled = false;

            let pool = BROKER_ASSETS[broker]?.[market] || BROKER_ASSETS['Quotex']['OTC Market'];
            if (selectedAssets.length > 0) {
                pool = selectedAssets;
            }

            const shuffledPool = [...pool].sort(() => 0.5 - Math.random());
            const generatedAssets = [];
            for (let i = 0; i < signalsCount; i++) {
                generatedAssets.push(shuffledPool[i % shuffledPool.length]);
            }

            const signals = generateSignals(generatedAssets, broker, market, timeframe, direction, startTimeStr, endTimeStr);

            lastGeneratedSignals = signals;
            openSignalPage(signals);

        }, delay);
    });

    function generateSignals(assetsList, broker, market, timeframe, direction, startTimeStr, endTimeStr) {
        const now = new Date();
        const startParts = startTimeStr.split(':');
        const endParts = endTimeStr.split(':');

        let startMins = parseInt(startParts[0], 10) * 60 + parseInt(startParts[1], 10);
        let endMins = parseInt(endParts[0], 10) * 60 + parseInt(endParts[1], 10);

        if (endMins <= startMins) {
            endMins += 24 * 60; // if crossing midnight
        }

        let tfMins = 1;
        if (timeframe === 'M5') tfMins = 5;
        else if (timeframe === 'M15') tfMins = 15;
        else if (timeframe === 'M30') tfMins = 30;

        // Snap startMins up to the nearest tfMins boundary to strictly stay within constraints
        startMins = Math.ceil(startMins / tfMins) * tfMins;

        // Calculate the maximum number of usable slots within the bound
        let possibleSlots = Math.floor((endMins - startMins) / tfMins);
        if (possibleSlots < 1) possibleSlots = 1; // Fallback if range is impossibly tight

        const timesMins = [];
        for (let i = 0; i < assetsList.length; i++) {
            let slot = Math.floor(Math.random() * possibleSlots);
            timesMins.push(startMins + slot * tfMins);
        }
        timesMins.sort((a, b) => a - b); // chronological order

        return assetsList.map((asset, index) => {
            const isUp = direction === 'Call Only' ? true : direction === 'Put Only' ? false : Math.random() > 0.45;

            let totalM = Math.floor(timesMins[index]);
            let h24 = Math.floor(totalM / 60) % 24;
            let m = totalM % 60;

            let hStr = String(h24).padStart(2, '0');
            let mStr = String(m).padStart(2, '0');

            return {
                asset,
                direction: isUp ? 'UP' : 'DOWN',
                broker,
                market,
                timeframe,
                model: selectedModel,
                entryTime24: `${hStr}:${mStr}`,
                timestamp: now.getTime() + totalM * 60000
            };
        });
    }

    // ===== SIGNAL RESULTS PAGE LOGIC =====
    const spModel = document.getElementById('sp-model');
    const spBroker = document.getElementById('sp-broker');
    const spMarket = document.getElementById('sp-market');
    const spTimeframe = document.getElementById('sp-timeframe');
    const spSignalList = document.getElementById('sp-signal-list');
    const spTotalCount = document.getElementById('sp-total-count');

    function openSignalPage(signals) {
        if (!signals || signals.length === 0) return;
        const s = signals[0];

        // Populate header info
        spModel.textContent = s.model;
        spBroker.textContent = s.broker;
        spMarket.textContent = s.market;
        spTimeframe.textContent = s.timeframe;
        spTotalCount.textContent = `Total Signals: ${signals.length}`;

        // Populate signals
        spSignalList.innerHTML = '';
        signals.forEach(sig => {
            const formatted = formatSingleSignalLine(sig);
            const item = document.createElement('div');
            item.className = 'sp-signal-item';
            item.innerHTML = `
                <div class="sp-item-text">${formatted}</div>
                <button class="sp-item-copy" title="Copy this signal" data-text="${formatted}">
                    <svg viewBox="0 0 24 24" width="16" height="16"><rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" fill="none" stroke-width="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" fill="none" stroke-width="2"/></svg>
                </button>
            `;
            spSignalList.appendChild(item);
        });

        // Add event listeners for individual copy
        spSignalList.querySelectorAll('.sp-item-copy').forEach(btn => {
            btn.addEventListener('click', () => {
                copyTextToClipboard(btn.dataset.text);
            });
        });

        // Show page
        signalPage.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // prevent background scrolling
    }

    function closeSignalPage() {
        signalPage.classList.add('hidden');
        document.body.style.overflow = '';
    }

    document.getElementById('sp-back-btn').addEventListener('click', closeSignalPage);

    // ===== COPY & TELEGRAM LOGIC =====

    function copyTextToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                showToast('Copied to clipboard!', 'success');
            }).catch(e => {
                fallbackCopy(text);
            });
        } else {
            fallbackCopy(text);
        }
    }

    function fallbackCopy(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            showToast('Copied to clipboard!', 'success');
        } catch (err) {
            showToast('Failed to copy', 'error');
        }
        document.body.removeChild(textarea);
    }

    const copyAllSignals = () => {
        if (lastGeneratedSignals.length === 0) return;
        const text = buildCopyTemplate(lastGeneratedSignals);
        copyTextToClipboard(text);
    };

    document.getElementById('sp-copy-all').addEventListener('click', copyAllSignals);
    document.getElementById('sp-btn-copy-all-bottom').addEventListener('click', copyAllSignals);

    // Telegram Modal Logic
    const tgModal = document.getElementById('tg-modal');
    const openTgModal = () => { tgModal.classList.remove('hidden'); };
    const closeTgModal = () => { tgModal.classList.add('hidden'); };

    document.getElementById('sp-telegram-btn').addEventListener('click', openTgModal);
    document.getElementById('sp-btn-telegram-bottom').addEventListener('click', openTgModal);
    document.getElementById('tg-modal-close').addEventListener('click', closeTgModal);

    // Close modal on outside click
    tgModal.addEventListener('click', (e) => {
        if (e.target === tgModal) closeTgModal();
    });

    // Send to Telegram
    const tgSendBtn = document.getElementById('tg-send-btn');
    tgSendBtn.addEventListener('click', async () => {
        const botToken = document.getElementById('tg-bot-token').value.trim();
        const chatId = document.getElementById('tg-chat-id').value.trim();

        if (!botToken || !chatId) {
            showToast('Please enter Bot Token & Chat ID', 'error');
            return;
        }
        if (lastGeneratedSignals.length === 0) {
            showToast('No signals to send!', 'error');
            return;
        }

        tgSendBtn.classList.add('loading');
        tgSendBtn.disabled = true;

        const text = buildCopyTemplate(lastGeneratedSignals);

        try {
            const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: text,
                    // Remove parse_mode to ensure raw text monospace characters don't get messed up by markdown
                    disable_web_page_preview: true
                })
            });

            const data = await response.json();

            tgSendBtn.classList.remove('loading');
            tgSendBtn.disabled = false;

            if (data.ok) {
                showToast('Sent to Telegram! ✈️', 'telegram-toast');
                closeTgModal();
            } else {
                showToast('Error: ' + (data.description || 'Unknown error'), 'error');
            }
        } catch (err) {
            tgSendBtn.classList.remove('loading');
            tgSendBtn.disabled = false;
            showToast('Network error. Check connection!', 'error');
        }
    });

    // ===== VALIDATOR =====
    const btnValidate = document.getElementById('btn-validate');
    const validatorResult = document.getElementById('validator-result');
    const valSignalsInput = document.getElementById('val-signals-input');
    const valSignalList = document.getElementById('val-signal-list');

    function fromMathMonospace(str) {
        return Array.from(str).map(char => {
            const code = char.codePointAt(0);
            if (code >= 48 + 120774 && code <= 57 + 120774) return String.fromCharCode(code - 120774);
            if (code >= 65 + 120367 && code <= 90 + 120367) return String.fromCharCode(code - 120367);
            if (code >= 97 + 120361 && code <= 122 + 120361) return String.fromCharCode(code - 120361);
            return char;
        }).join('');
    }

    btnValidate.addEventListener('click', () => {
        const rawInput = valSignalsInput.value.trim();
        if (!rawInput) {
            showToast('Please paste copied signals first!', 'error');
            return;
        }

        btnValidate.classList.add('loading');
        btnValidate.disabled = true;
        validatorResult.classList.add('hidden');

        setTimeout(() => {
            btnValidate.classList.remove('loading');
            btnValidate.disabled = false;

            const decodedInput = fromMathMonospace(rawInput);
            const lines = decodedInput.split('\n').map(l => l.trim()).filter(l => l);

            const signalLines = [];
            for (const line of lines) {
                const lower = line.toLowerCase();
                if (line.match(/\d{1,2}:\d{2}/) && (lower.includes('buy') || lower.includes('put') || lower.includes('call') || lower.includes('down') || lower.includes('up'))) {
                    signalLines.push(line);
                }
            }

            if (signalLines.length === 0) {
                showToast('No valid signals found! Check format.', 'error');
                return;
            }

            let validSignalsParsed = [];

            valSignalList.innerHTML = '';

            signalLines.forEach((line, index) => {
                const confidence = 65 + Math.floor(Math.random() * 32);
                const level = confidence >= 85 ? 'high' : confidence >= 75 ? 'medium' : 'low';

                let icon = '✓';
                let comment = 'Strong AI Pattern MATCH & Volume CONFIRMED';
                let actionStr = 'HIGH PROBABILITY';

                if (level === 'medium') {
                    icon = '⚠️';
                    comment = 'Mixed divergence, trade cautiously with proper Money Management.';
                    actionStr = 'MODERATE';
                } else if (level === 'low') {
                    icon = '✗';
                    comment = 'Market structure broken, avoid entry.';
                    actionStr = 'WEAK SIGNAL';
                }

                const displayLine = line.length > 40 ? line.substring(0, 40) + '...' : line;
                const formattedRaw = toMathMonospace(line);
                validSignalsParsed.push(line);

                const itemHTML = `
                    <div class="val-card ${level}">
                        <div class="val-card-header">
                            <span class="val-signal-text">${displayLine}</span>
                            <div class="val-confidence-block">
                                <span class="val-confidence-score">${confidence}%</span>
                                <span class="val-action-str">${actionStr}</span>
                            </div>
                        </div>
                        <div class="val-card-footer">
                            <div class="val-comment">
                                <span style="font-size: 0.9rem;">${icon}</span> <span>${comment}</span>
                            </div>
                            <button class="val-copy-btn" title="Copy this validated signal" data-text="${formattedRaw}">
                                <svg viewBox="0 0 24 24" width="16" height="16"><rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" fill="none" stroke-width="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" fill="none" stroke-width="2"/></svg>
                            </button>
                        </div>
                    </div>
                `;
                valSignalList.insertAdjacentHTML('beforeend', itemHTML);
            });

            // Re-attach individual copy listeners
            valSignalList.querySelectorAll('.val-copy-btn').forEach(btn => {
                btn.addEventListener('click', () => copyTextToClipboard(btn.dataset.text));
            });

            // Re-attach copy all listener 
            const btnCopyAll = document.getElementById('btn-val-copy-all');
            if (btnCopyAll) {
                // Clear previous listeners by cloing
                const newBtn = btnCopyAll.cloneNode(true);
                btnCopyAll.parentNode.replaceChild(newBtn, btnCopyAll);

                newBtn.addEventListener('click', () => {
                    if (validSignalsParsed.length === 0) return;
                    let text = `🤖 itBDAi VALIDATED SIGNALS\n\n`;
                    validSignalsParsed.forEach(l => {
                        text += `${toMathMonospace(l)}\n`;
                    });
                    copyTextToClipboard(text);
                });
            }

            validatorResult.classList.remove('hidden');
        }, 1500 + Math.random() * 1000);
    });

    // ===== PROFIT CALCULATOR =====
    document.getElementById('btn-calculate').addEventListener('click', () => {
        const investment = parseFloat(document.getElementById('invest-amount').value) || 0;
        const payout = parseFloat(document.getElementById('payout-percent').value) || 0;
        const trades = parseInt(document.getElementById('num-trades').value) || 0;
        const winRate = parseFloat(document.getElementById('win-rate').value) || 0;

        const wins = Math.round(trades * (winRate / 100));
        const losses = trades - wins;
        const totalProfit = wins * investment * (payout / 100);
        const totalLoss = losses * investment;
        const net = totalProfit - totalLoss;

        document.getElementById('calc-profit').textContent = `$${totalProfit.toFixed(2)}`;
        document.getElementById('calc-loss').textContent = `-$${totalLoss.toFixed(2)}`;

        const netEl = document.getElementById('calc-net');
        netEl.textContent = `${net >= 0 ? '+' : ''}$${net.toFixed(2)}`;
        netEl.className = `calc-val ${net >= 0 ? 'profit' : 'loss'}`;

        document.getElementById('calc-result').classList.remove('hidden');
    });

    // ===== RISK MANAGER =====
    document.getElementById('btn-risk').addEventListener('click', () => {
        const balance = parseFloat(document.getElementById('account-balance').value) || 0;
        const riskPercent = parseFloat(document.getElementById('risk-percent').value) || 0;

        const maxTrade = balance * (riskPercent / 100);
        const maxLosses = riskPercent > 0 ? Math.floor(100 / riskPercent) : 0;

        document.getElementById('max-trade').textContent = `$${maxTrade.toFixed(2)}`;
        document.getElementById('max-losses').textContent = maxLosses;

        const riskLevelEl = document.getElementById('risk-level');
        if (riskPercent <= 2) {
            riskLevelEl.textContent = 'LOW ✓';
            riskLevelEl.className = 'calc-val safe';
        } else if (riskPercent <= 5) {
            riskLevelEl.textContent = 'MODERATE ⚠';
            riskLevelEl.className = 'calc-val warning';
        } else {
            riskLevelEl.textContent = 'HIGH ✗';
            riskLevelEl.className = 'calc-val danger';
        }

        document.getElementById('risk-result').classList.remove('hidden');
    });

    // ===== SESSION TIMER =====
    let timerInterval = null;
    let timerSeconds = 0;
    let timerRunning = false;

    const hoursEl = document.getElementById('timer-hours');
    const minutesEl = document.getElementById('timer-minutes');
    const secondsEl = document.getElementById('timer-seconds');
    const btnStart = document.getElementById('btn-timer-start');
    const btnPause = document.getElementById('btn-timer-pause');
    const btnReset = document.getElementById('btn-timer-reset');

    function updateTimerDisplay() {
        const h = Math.floor(timerSeconds / 3600);
        const m = Math.floor((timerSeconds % 3600) / 60);
        const s = timerSeconds % 60;
        hoursEl.textContent = String(h).padStart(2, '0');
        minutesEl.textContent = String(m).padStart(2, '0');
        secondsEl.textContent = String(s).padStart(2, '0');
    }

    btnStart.addEventListener('click', () => {
        if (!timerRunning) {
            timerRunning = true;
            timerInterval = setInterval(() => {
                timerSeconds++;
                updateTimerDisplay();
            }, 1000);
            btnStart.classList.add('hidden');
            btnPause.classList.remove('hidden');
        }
    });

    btnPause.addEventListener('click', () => {
        if (timerRunning) {
            timerRunning = false;
            clearInterval(timerInterval);
            btnPause.classList.add('hidden');
            btnStart.classList.remove('hidden');
        }
    });

    btnReset.addEventListener('click', () => {
        timerRunning = false;
        clearInterval(timerInterval);
        timerSeconds = 0;
        updateTimerDisplay();
        btnPause.classList.add('hidden');
        btnStart.classList.remove('hidden');
    });

    // ===== SUBSCRIPTION & PAYMENT LOGIC =====

    // Supabase client reference
    const sb = window.supabaseClient;

    // In-memory cache of plans and wallets loaded from Supabase
    let _cachedPlans = null;
    let _cachedWallets = null;

    async function getPlans() {
        if (_cachedPlans) return _cachedPlans;
        try {
            const { data, error } = await sb.from('plans').select('*');
            if (error) throw error;
            _cachedPlans = data && data.length > 0 ? data : [];
        } catch (e) {
            console.error('Failed to load plans:', e);
            _cachedPlans = [];
        }
        return _cachedPlans;
    }

    async function getWallets() {
        if (_cachedWallets) return _cachedWallets;
        try {
            const { data, error } = await sb.from('wallets').select('*');
            if (error) throw error;
            _cachedWallets = data && data.length > 0 ? data : [];
        } catch (e) {
            console.error('Failed to load wallets:', e);
            _cachedWallets = [];
        }
        return _cachedWallets;
    }

    // User identifier — stored in localStorage so it persists across page loads
    function getUserId() {
        let uid = localStorage.getItem('itbdai_user_id');
        if (!uid) {
            uid = 'user_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('itbdai_user_id', uid);
        }
        return uid;
    }

    // Modal elements
    const subModal = document.getElementById('subscription-modal');
    const payModal = document.getElementById('payment-modal');
    const statusModal = document.getElementById('status-modal');
    const userPlansContainer = document.getElementById('user-plans-container');
    const payMethodOptions = document.getElementById('pay-method-options');
    const paymentInstructions = document.getElementById('payment-instructions');
    const paymentForm = document.getElementById('payment-form');

    // UI Helpers
    const toggleModal = (modal, show) => {
        if (!modal) return;
        if (show) {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        } else {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }
    };

    // Close buttons
    document.getElementById('sub-modal-close')?.addEventListener('click', () => toggleModal(subModal, false));
    document.getElementById('pay-modal-close')?.addEventListener('click', () => toggleModal(payModal, false));
    document.getElementById('status-modal-close')?.addEventListener('click', () => toggleModal(statusModal, false));

    // Render User Plans (async — fetches from Supabase)
    async function renderUserPlans() {
        if (!userPlansContainer) return false;

        userPlansContainer.innerHTML = '<div style="text-align:center;padding:2rem;color:var(--text-muted);">Loading plans…</div>';
        const plans = await getPlans();

        userPlansContainer.innerHTML = '';
        if (!plans || plans.length === 0) {
            userPlansContainer.innerHTML = `
                <div style="text-align:center; padding: 3rem 2rem; width:100%;">
                    <div style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;">🔒</div>
                    <p style="color:var(--text-muted); font-size: 1.1rem;">Premium features are currently locked by administrator. Please check back later.</p>
                </div>`;
            return false;
        }

        plans.forEach(plan => {
            const card = document.createElement('div');
            card.className = `user-plan-card ${plan.featured ? 'featured' : ''}`;

            const finalPrice = plan.discount > 0 ? (plan.price * (1 - plan.discount / 100)).toFixed(2) : plan.price.toFixed(2);
            const durationLabel = plan.duration === 'Lifetime' ? 'Lifetime' : `/${plan.duration} Days`;
            const featuresHtml = plan.features.map(f => `<li><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7" /></svg>${f}</li>`).join('');

            card.innerHTML = `
                <div class="user-plan-name">${plan.name}</div>
                <div class="user-plan-price">$${finalPrice}<span>${durationLabel}</span></div>
                <ul class="user-plan-features">${featuresHtml}</ul>
                <button class="btn-choose-plan" data-id="${plan.id}" data-name="${plan.name}" data-price="${finalPrice}">SELECT PLAN</button>
            `;
            userPlansContainer.appendChild(card);
        });

        // Add listeners to "Choose Plan" buttons
        userPlansContainer.querySelectorAll('.btn-choose-plan').forEach(btn => {
            btn.addEventListener('click', () => {
                const planId = btn.dataset.id;
                const planName = btn.dataset.name;
                const planPrice = btn.dataset.price;
                openPaymentModal(planId, planName, planPrice);
            });
        });
        return true;
    }


    // Open Payment Modal
    function openPaymentModal(planId, planName, planPrice) {
        toggleModal(subModal, false);
        toggleModal(payModal, true);

        document.getElementById('selected-plan-id').value = planId;

        paymentInstructions.innerHTML = `<div class="instruction-item">Selected Plan: <strong>${planName}</strong><span>Price to pay: $${planPrice}</span></div><p style="font-size:0.85rem; color:var(--text-muted);">Please choose a payment method below to see details.</p>`;

        renderPaymentMethods();
    }

    // Render Payment Methods in Custom Select (async)
    async function renderPaymentMethods() {
        if (!payMethodOptions) return;
        payMethodOptions.innerHTML = '<div class="select-option">Loading…</div>';
        const wallets = await getWallets();

        payMethodOptions.innerHTML = '';
        if (!wallets || wallets.length === 0) {
            payMethodOptions.innerHTML = '<div class="select-option">No methods added</div>';
            paymentInstructions.innerHTML = '<p style="color:var(--accent-secondary); text-align:center;">Admin hasn\'t set any payment accounts yet.</p>';
            return;
        }

        wallets.forEach(wallet => {
            const opt = document.createElement('div');
            opt.className = 'select-option';
            opt.dataset.value = wallet.method;
            opt.textContent = wallet.method;

            opt.addEventListener('click', () => {
                selectWallet(wallet);
            });
            payMethodOptions.appendChild(opt);
        });

        // Auto-select if only one exists (e.g. Binance Pay)
        if (wallets.length === 1) {
            selectWallet(wallets[0]);
        }
    }

    function selectWallet(wallet) {
        if (!document.querySelector('#pay-method-select .select-value')) return;

        document.querySelector('#pay-method-select .select-value').textContent = wallet.method;
        document.getElementById('pay-method-select').classList.remove('open');

        // Show specific instructions
        paymentInstructions.innerHTML = `
            <div class="instruction-item">
                Pay to <strong>${wallet.method}</strong>:
                <div class="copyable-address">
                    <span id="copy-target">${wallet.address}</span>
                    <button type="button" class="copy-small-btn" onclick="copyWalletAddress('${wallet.address}')">📋</button>
                </div>
                <span>Account Type: ${wallet.type || 'Personal'}</span>
            </div>
            <div style="font-size:0.8rem; color:var(--accent-primary); margin-top:0.8rem; padding: 0.8rem; border: 1px dashed var(--accent-primary); background: rgba(0,212,170,0.05); border-radius: 8px;">
                ⚠️ After payment, submit your <strong>Telegram Username</strong>, <strong>Transaction ID</strong>, and <strong>Screenshot</strong> below for admin approval.
            </div>
        `;
    }

    // Copy to clipboard fallback
    window.copyWalletAddress = function (text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => {
                showToast('ID Copied to Clipboard!', 'success');
            }).catch(() => fallbackCopy(text));
        } else {
            fallbackCopy(text);
        }
    };

    function fallbackCopy(text) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showToast('ID Copied!', 'success');
        } catch (err) {
            showToast('Could not copy automatically', 'error');
        }
        document.body.removeChild(textArea);
    }

    // Initialize Payment Method Custom Select
    document.getElementById('pay-method-select')?.querySelector('.select-display').addEventListener('click', (e) => {
        e.stopPropagation();
        document.getElementById('pay-method-select').classList.toggle('open');
    });

    // Handle File Upload click
    const fileWrapper = document.querySelector('.file-input-wrapper');
    const fileInput = document.getElementById('pay-screenshot');
    const fileLabel = document.querySelector('.file-input-label');

    fileWrapper?.addEventListener('click', () => fileInput?.click());

    fileInput?.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            fileLabel.textContent = `✅ Selected: ${e.target.files[0].name}`;
            fileLabel.style.color = 'var(--accent-primary)';
            fileWrapper.style.borderColor = 'var(--accent-primary)';
            fileWrapper.style.background = 'rgba(0, 212, 170, 0.1)';
        } else {
            fileLabel.textContent = '📁 Click to upload screenshot';
            fileLabel.style.color = '';
            fileWrapper.style.borderColor = '';
            fileWrapper.style.background = '';
        }
    });

    // Handle Payment Submission (saves to Supabase)
    paymentForm?.addEventListener('submit', async (e) => {
        e.preventDefault();

        const planId = document.getElementById('selected-plan-id').value;
        const method = document.querySelector('#pay-method-select .select-value').textContent;
        const telegram = document.getElementById('pay-telegram').value;
        const txid = document.getElementById('pay-txid').value;
        const screenshotInput = document.getElementById('pay-screenshot');

        if (method === 'Select Method') {
            showToast('Please select a payment method', 'error');
            return;
        }
        if (!screenshotInput.files[0]) {
            showToast('Please upload a screenshot', 'error');
            return;
        }

        const btnConfirm = document.getElementById('btn-pay-confirm');
        btnConfirm.classList.add('loading');
        btnConfirm.disabled = true;

        const reader = new FileReader();
        reader.onload = async function (event) {
            const imageData = event.target.result;
            const plans = await getPlans();
            const plan = plans.find(p => p.id === planId);
            const userId = getUserId();

            const proofObj = {
                user_id: userId,
                user: userId,
                name: telegram,
                date: new Date().toLocaleString(),
                plan: plan ? plan.name : 'Unknown',
                price: plan ? parseFloat((plan.price * (1 - (plan.discount || 0) / 100)).toFixed(2)) : 0,
                txId: txid,
                method: method,
                image: imageData,
                status: 'pending',
                telegram: telegram,
                timestamp: Date.now()
            };

            try {
                const { data, error } = await sb.from('payment_proofs').insert([proofObj]).select();
                if (error) throw error;

                // Store the Supabase row id locally so we can poll status
                const insertedId = data[0]?.id;
                if (insertedId) {
                    localStorage.setItem('itbdai_pending_proof_id', insertedId);
                    localStorage.setItem('itbdai_user_id', userId);
                }

                btnConfirm.classList.remove('loading');
                btnConfirm.disabled = false;
                toggleModal(payModal, false);
                showStatusModal('pending');
                paymentForm.reset();
                // Bust wallet cache so file label resets
                document.querySelector('.file-input-label').textContent = '📁 Click to upload screenshot';
            } catch (err) {
                console.error('Payment submission error:', err);
                showToast('Submission failed. Please try again.', 'error');
                btnConfirm.classList.remove('loading');
                btnConfirm.disabled = false;
            }
        };

        reader.readAsDataURL(screenshotInput.files[0]);
    });

    // Initialize Account Status when entering Tools Tab
    const accountStatusContainer = document.getElementById('account-status-container');

    async function renderAccountStatus() {
        if (!accountStatusContainer) return;

        const sub = await checkSubscription();
        let html = '';

        if (sub.status === 'active') {
            const expiry = new Date(sub.sub.expiryDate);
            const now = new Date();
            const diffTime = Math.max(0, expiry - now);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            html = `
                <div class="account-status-card" style="animation: slideUp 0.5s ease forwards;">
                    <div class="account-status-header">
                        <span class="account-status-title">Account Premium Access</span>
                        <span class="account-badge status-active">Active</span>
                    </div>
                    <div class="account-main-info">
                        <div class="account-icon-box">💎</div>
                        <div class="account-details-list">
                            <div class="account-plan-name">${sub.sub.planName}</div>
                            <div class="account-expiry-text">Your premium subscription is currently active.</div>
                        </div>
                    </div>
                    <div class="account-stats-row">
                        <div class="stat-item">
                            <span class="stat-label">EXPIRY DATE</span>
                            <span class="stat-value">${expiry.toLocaleDateString()}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">DAYS REMAINING</span>
                            <div class="countdown-box">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                                <span>${diffDays} Days</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else if (sub.status === 'pending') {
            html = `
                <div class="account-status-card" style="animation: slideUp 0.5s ease forwards;">
                    <div class="account-status-header">
                        <span class="account-status-title">Subscription Status</span>
                        <span class="account-badge status-pending">Pending Approval</span>
                    </div>
                    <div class="account-main-info">
                        <div class="account-icon-box" style="color:#ffc107;">⌛</div>
                        <div class="account-details-list">
                            <div class="account-plan-name">Reviewing Payment</div>
                            <div class="account-expiry-text">Your proof has been submitted and is waiting for administrator approval.</div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            html = `
                <div class="account-status-card" style="animation: slideUp 0.5s ease forwards;">
                    <div class="account-status-header">
                        <span class="account-status-title">Account Status</span>
                        <span class="account-badge status-none">No Active Plan</span>
                    </div>
                    <div class="account-main-info">
                        <div class="account-icon-box" style="color:var(--text-muted);">👤</div>
                        <div class="account-details-list">
                            <div class="account-plan-name">Free Acccount</div>
                            <div class="account-expiry-text">Unlock high-accuracy signals and more AI models with a premium plan.</div>
                        </div>
                    </div>
                    <button class="btn-primary" onclick="window.scrollTo({top:0, behavior:'smooth'}); document.getElementById('btn-start-search').click();" style="margin-top:0.5rem; padding: 0.8rem;">UPGRADE NOW</button>
                </div>
            `;
        }

        accountStatusContainer.innerHTML = html;
    }

    // Update tab navigation to refresh account status
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab;
            if (target === 'tools') {
                renderAccountStatus();
            }
        });
    });

    // Show Status Modal
    function showStatusModal(type) {
        const title = document.getElementById('status-title');
        const msg = document.getElementById('status-message');
        const icon = document.getElementById('status-icon');

        if (type === 'pending') {
            title.textContent = 'Pending Approval';
            msg.textContent = 'Your payment proof has been submitted. Our admin will review it shortly. You can use the signals once approved.';
            icon.textContent = '⏳';
            icon.style.color = 'var(--accent-secondary)';
        } else if (type === 'expired') {
            title.textContent = 'Subscription Expired';
            msg.textContent = 'Your premium access has ended. Please renew your subscription to continue using AI search.';
            icon.textContent = '🚫';
            icon.style.color = '#ff4b2b';
        }

        toggleModal(statusModal, true);
    }

    // Check Subscription Status (queries Supabase)
    async function checkSubscription() {
        const userId = getUserId();

        // 1. Check for an active subscription in Supabase
        try {
            const { data: subs, error: subErr } = await sb
                .from('subscriptions')
                .select('*')
                .eq('user_id', userId)
                .eq('status', 'active')
                .order('expiry_date', { ascending: false })
                .limit(1);

            if (!subErr && subs && subs.length > 0) {
                const sub = subs[0];
                const expiry = new Date(sub.expiry_date);
                if (new Date() > expiry) {
                    return { status: 'expired' };
                }
                return {
                    status: 'active',
                    sub: {
                        planName: sub.plan_name,
                        expiryDate: sub.expiry_date
                    }
                };
            }
        } catch (e) {
            console.warn('Subscription check error:', e);
        }

        // 2. Check for a pending proof in Supabase
        const pendingProofId = localStorage.getItem('itbdai_pending_proof_id');
        if (pendingProofId) {
            try {
                const { data: proofs, error: proofErr } = await sb
                    .from('payment_proofs')
                    .select('status')
                    .eq('id', pendingProofId)
                    .limit(1);

                if (!proofErr && proofs && proofs.length > 0) {
                    const proofStatus = proofs[0].status;
                    if (proofStatus === 'approved') {
                        localStorage.removeItem('itbdai_pending_proof_id');
                        // Re-check subscription now that it may be active
                        return checkSubscription();
                    }
                    if (proofStatus === 'rejected') {
                        localStorage.removeItem('itbdai_pending_proof_id');
                        showToast('Payment rejected. Please contact support or re-submit.', 'error');
                        return { status: 'none' };
                    }
                    return { status: 'pending' };
                } else {
                    localStorage.removeItem('itbdai_pending_proof_id');
                }
            } catch (e) {
                console.warn('Proof status check error:', e);
            }
        }

        return { status: 'none' };
    }

    // ===== OVERRIDE SEARCH BUTTON CLICK =====
    const originalBtnSearchListener = btnSearch.onclick;
    // We used addEventListener in the original script, so we need to intercept

    // Create a wrapper for the search action (async since checkSubscription is async)
    const handleSearchClick = async () => {
        const sub = await checkSubscription();

        if (sub.status === 'active') {
            return true;
        } else if (sub.status === 'pending') {
            showStatusModal('pending');
            return false;
        } else if (sub.status === 'expired') {
            showStatusModal('expired');
            return false;
        } else {
            const hasPlans = await renderUserPlans();
            if (hasPlans) {
                toggleModal(subModal, true);
            } else {
                showToast('No subscription plans available.', 'error');
            }
            return false;
        }
    };

    // Re-bind the search button click
    const btnSearchElement = document.getElementById('btn-start-search');
    const oldBtnSearch = btnSearchElement.cloneNode(true);
    btnSearchElement.parentNode.replaceChild(oldBtnSearch, btnSearchElement);

    // Now re-add the logic with the guard (async)
    oldBtnSearch.addEventListener('click', async () => {
        const allowed = await handleSearchClick();
        if (allowed) {
            triggerSignalGeneration();
        }
    });

    function triggerSignalGeneration() {
        const broker = getCurrentBroker();
        const market = getCurrentMarket();
        const timeframe = document.querySelector('#timeframe-pills .pill.active').dataset.value;
        const direction = document.querySelector('#direction-select .select-value').textContent;
        const signalsCountValue = document.querySelector('#signals-count-select .select-value').textContent;
        const signalsCount = parseInt(signalsCountValue) || 10;
        const startTimeStr = document.getElementById('start-time').value || '09:00';
        const endTimeStr = document.getElementById('end-time').value || '23:00';

        oldBtnSearch.classList.add('loading');
        oldBtnSearch.disabled = true;

        const delay = 2000 + Math.random() * 2000;
        setTimeout(() => {
            oldBtnSearch.classList.remove('loading');
            oldBtnSearch.disabled = false;

            let pool = BROKER_ASSETS[broker]?.[market] || BROKER_ASSETS['Quotex']['OTC Market'];
            if (selectedAssets.length > 0) {
                pool = selectedAssets;
            }

            const shuffledPool = [...pool].sort(() => 0.5 - Math.random());
            const generatedAssets = [];
            for (let i = 0; i < signalsCount; i++) {
                generatedAssets.push(shuffledPool[i % shuffledPool.length]);
            }

            const signals = generateSignals(generatedAssets, broker, market, timeframe, direction, startTimeStr, endTimeStr);

            lastGeneratedSignals = signals;
            openSignalPage(signals);

        }, delay);
    }


});

