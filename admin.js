/**
 * admin.js - Logic for the Administrator Dashboard
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Login Logic ---
    const loginForm = document.getElementById('login-form');
    const loginEmail = document.getElementById('login-email');
    const loginPassword = document.getElementById('login-password');
    const loginError = document.getElementById('login-error');
    const btnLogin = document.getElementById('btn-login');

    // Hardcoded credentials as requested
    const ADMIN_EMAIL = 'Itbdparvej@gmail.com';
    const ADMIN_PASS = 'itBDparvej';

    // --- Supabase Global Access ---
    const sb = window.supabaseClient;

    // Data State
    let plansData = [];
    let walletsData = [];
    let proofsData = [];

    // Load initial data from Supabase
    async function loadDataFromSupabase() {
        try {
            const { data: plans, error: plansErr } = await sb.from('plans').select('*');
            if (plansErr) throw plansErr;
            plansData = plans || [];

            const { data: wallets, error: walletsErr } = await sb.from('wallets').select('*');
            if (walletsErr) throw walletsErr;
            walletsData = wallets || [];

            const { data: proofs, error: proofsErr } = await sb.from('payment_proofs').select('*');
            if (proofsErr) throw proofsErr;
            proofsData = proofs || [];

            return true;
        } catch (err) {
            console.error('Error fetching data:', err);
            showToast('Database connection failed.', 'error');
            return false;
        }
    }

    let platformHolding = 5000; // in USD
    let totalUsersCount = 1248;
    let currentEditPlanId = null;

    // Helper to save data (No longer used as we save per action)
    const saveData = () => { };

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            btnLogin.classList.add('loading');
            loginError.classList.add('hidden');

            setTimeout(async () => {
                btnLogin.classList.remove('loading');
                if (loginEmail.value.toLowerCase() === ADMIN_EMAIL.toLowerCase() && loginPassword.value === ADMIN_PASS) {
                    const loaded = await loadDataFromSupabase();
                    if (loaded) {
                        document.getElementById('admin-login').classList.add('hidden');
                        document.getElementById('admin-dashboard').classList.remove('hidden');
                        renderAll();
                    }
                } else {
                    loginError.classList.remove('hidden');
                }
            }, 800);
        });
    }

    function renderAll() {
        renderOverview();
        renderPlans();
        renderWallets();
        renderProofs();
    }

    // --- Logout Logic ---
    const btnLogout = document.getElementById('btn-logout');
    if (btnLogout) {
        btnLogout.addEventListener('click', () => {
            document.getElementById('admin-dashboard').classList.add('hidden');
            document.getElementById('admin-login').classList.remove('hidden');
            loginForm.reset();
            loginError.classList.add('hidden');
        });
    }

    // --- Sidebar Navigation ---
    const navItems = document.querySelectorAll('.nav-item[data-target]');
    const adminViews = document.querySelectorAll('.admin-view');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            adminViews.forEach(view => view.classList.remove('active'));
            const targetId = 'view-' + item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');

            // Re-render only if logged in and authenticated
            if (!document.getElementById('admin-dashboard').classList.contains('hidden')) {
                loadDataFromSupabase().then(() => renderAll());
            }
        });
    });

    // --- Payment Proof Logic ---
    const proofTbody = document.getElementById('proof-tbody');
    const proofBadge = document.getElementById('proof-badge');
    const statPendingProofs = document.getElementById('stat-pending-proofs');

    function renderProofs() {
        if (!proofTbody) return;
        proofTbody.innerHTML = '';
        let pendingCount = 0;

        proofsData.forEach(proof => {
            if (proof.status === 'pending') pendingCount++;
            const tr = document.createElement('tr');
            let statusBadgeHtml = '';
            let actionsHtml = '';

            if (proof.status === 'pending') {
                statusBadgeHtml = `<span class="status-badge pending">Pending</span>`;
                actionsHtml = `
                    <div class="action-buttons">
                        <button class="btn-approve" onclick="window.updateProofStatus('${proof.id}', 'approved')">Approve</button>
                        <button class="btn-reject" onclick="window.updateProofStatus('${proof.id}', 'rejected')">Reject</button>
                    </div>
                `;
            } else if (proof.status === 'approved') {
                statusBadgeHtml = `<span class="status-badge active">Approved</span>`;
                actionsHtml = `<span class="text-muted" style="font-size:0.8rem;">Processed</span>`;
            } else if (proof.status === 'rejected') {
                statusBadgeHtml = `<span class="status-badge rejected">Rejected</span>`;
                actionsHtml = `<span class="text-muted" style="font-size:0.8rem;">Processed</span>`;
            }

            tr.innerHTML = `
                <td>
                    <div><span style="color: var(--accent-primary); font-size: 0.7rem; font-weight: 800; display: block; margin-bottom: 2px;">TELEGRAM USER</span><strong>${proof.name}</strong></div>
                    <div style="font-size: 0.8rem; color: var(--text-muted);">${proof.user}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">${proof.date}</div>
                </td>
                <td><span style="color: var(--accent-secondary); font-weight: 600;">${proof.plan}</span> <span style="font-size:0.8rem; color:var(--text-muted);">— $${proof.price}</span></td>
                <td>
                    <div><strong>TxID:</strong> ${proof.txId}</div>
                    <div style="font-size: 0.8rem; color: var(--text-muted);">Method: ${proof.method}</div>
                </td>
                <td>
                    <img class="proof-img" src="${proof.image}" alt="Proof" onclick="window.showProofImage('${proof.image}')">
                </td>
                <td>
                    <div style="margin-bottom: 0.5rem;">${statusBadgeHtml}</div>
                    ${actionsHtml}
                </td>
            `;
            proofTbody.appendChild(tr);
        });

        if (proofBadge) {
            proofBadge.textContent = pendingCount;
            proofBadge.style.display = pendingCount > 0 ? 'inline-block' : 'none';
        }
        if (statPendingProofs) {
            statPendingProofs.textContent = pendingCount;
        }
    }

    window.updateProofStatus = async function (id, newStatus) {
        if (confirm(`Are you sure you want to ${newStatus === 'approved' ? 'APPROVE' : 'REJECT'} this payment?`)) {
            const { error: proofErr } = await sb.from('payment_proofs').update({ status: newStatus }).eq('id', id);

            if (proofErr) {
                console.error('Update proof error:', proofErr);
                alert('Failed to update proof status.');
                return;
            }

            if (newStatus === 'approved') {
                const proof = proofsData.find(p => p.id === id);
                if (proof) {
                    const plan = plansData.find(p => p.name === proof.plan);
                    const durationDays = plan ? parseInt(plan.duration) : 30;

                    const expiryDate = new Date();
                    if (plan && plan.duration === 'Lifetime') {
                        expiryDate.setFullYear(expiryDate.getFullYear() + 100);
                    } else {
                        const days = isNaN(durationDays) ? 30 : durationDays;
                        expiryDate.setDate(expiryDate.getDate() + days);
                    }

                    const subObj = {
                        user_id: proof.user_id || proof.user, // Handle both old and new schema
                        plan_name: proof.plan,
                        status: 'active',
                        expiry_date: expiryDate.toISOString(),
                        activated_at: new Date().toISOString(),
                        telegram: proof.name // From script.js: name is telegram
                    };

                    const { error: subErr } = await sb.from('subscriptions').upsert([subObj]);
                    if (subErr) console.error('Upsert sub error:', subErr);
                }
            }

            await loadDataFromSupabase();
            renderProofs();
            renderOverview();
            alert(`Payment proof ${newStatus.toUpperCase()} successfully.`);
        }
    };



    // --- Delete Plan Logic ---
    window.deletePlan = async function (id) {
        if (confirm('Are you sure you want to delete this subscription plan?')) {
            const { error } = await sb.from('plans').delete().eq('id', id);
            if (error) {
                console.error('Delete error:', error);
                alert('Failed to delete plan.');
            } else {
                await loadDataFromSupabase();
                renderPlans();
                renderOverview();
            }
        }
    };

    // --- Edit Plan Logic ---
    window.editPlan = function (id) {
        const plan = plansData.find(p => p.id === id);
        if (!plan) return;

        currentEditPlanId = id;
        document.getElementById('plan-modal-title').textContent = 'Edit Subscription Plan';

        document.getElementById('plan-name').value = plan.name;
        document.getElementById('plan-price').value = plan.price;
        document.getElementById('plan-discount').value = plan.discount;
        document.getElementById('plan-duration').value = plan.duration;
        document.getElementById('plan-features').value = plan.features.join(', ');

        toggleModal('plan-modal', true);
    };

    // --- Delete Wallet Logic ---
    window.deleteWallet = async function (id) {
        if (confirm('Are you sure you want to remove this payment method?')) {
            const { error } = await sb.from('wallets').delete().eq('id', id);
            if (error) {
                console.error('Delete error:', error);
                alert('Failed to delete wallet.');
            } else {
                await loadDataFromSupabase();
                renderWallets();
            }
        }
    };

    // --- Render Overview Stats ---
    function renderOverview() {
        const pending = proofsData.filter(p => p.status === 'pending').length;
        const approvedProofs = proofsData.filter(p => p.status === 'approved');
        const activeSubsCount = approvedProofs.length + 840; // Base count + live approvals

        const dynamicRevenue = approvedProofs.reduce((acc, curr) => acc + (curr.price || 0), 0);

        // Update Stat Cards
        document.getElementById('stat-total-users').textContent = (totalUsersCount + approvedProofs.length).toLocaleString();
        document.getElementById('stat-active-subs').textContent = activeSubsCount.toLocaleString();
        document.getElementById('stat-total-revenue').textContent = '$' + (platformHolding + dynamicRevenue).toLocaleString();

        if (document.getElementById('stat-pending-proofs')) {
            document.getElementById('stat-pending-proofs').textContent = pending;
        }

        const statWalletBalance = document.getElementById('stat-wallet-balance');
        if (statWalletBalance) {
            statWalletBalance.textContent = '$' + (platformHolding + dynamicRevenue).toLocaleString();
        }

        // Update Overview Recent Activity Table
        const recentTbody = document.getElementById('recent-activity-tbody');
        if (recentTbody) {
            recentTbody.innerHTML = '';
            // Show last 5 proofs (latest first)
            const recentProofs = [...proofsData].reverse().slice(0, 5);

            if (recentProofs.length === 0) {
                recentTbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 2rem; color: var(--text-muted);">No recent activity yet.</td></tr>';
            } else {
                recentProofs.forEach(proof => {
                    const tr = document.createElement('tr');
                    let badgeClass = proof.status === 'approved' ? 'active' : (proof.status === 'pending' ? 'pending' : 'rejected');
                    tr.innerHTML = `
                        <td><strong>${proof.plan}</strong></td>
                        <td>${proof.name || 'N/A'}</td>
                        <td>${proof.date}</td>
                        <td><span class="status-badge ${badgeClass}">${proof.status.charAt(0).toUpperCase() + proof.status.slice(1)}</span></td>
                    `;
                    recentTbody.appendChild(tr);
                });
            }
        }
    }

    // --- Render Plans Logic ---
    function renderPlans() {
        const plansContainer = document.getElementById('plans-container');
        if (!plansContainer) return;

        plansContainer.innerHTML = '';
        plansData.forEach(plan => {
            const card = document.createElement('div');
            card.className = `plan-card ${plan.featured ? 'featured' : ''}`;

            const featuresListHtml = plan.features.map(f => `<li>${f}</li>`).join('');
            const discountHtml = plan.discount > 0 ? `<div class="discount-badge">-${plan.discount}%</div>` : '';
            const finalPrice = plan.discount > 0 ? (plan.price * (1 - plan.discount / 100)).toFixed(2) : plan.price.toFixed(2);
            const durationLabel = plan.duration === 'Lifetime' ? 'Lifetime' : `/${plan.duration} Days`;

            card.innerHTML = `
                ${discountHtml}
                <h3 class="plan-name">${plan.name}</h3>
                <div class="plan-price">$${finalPrice}<span>${durationLabel}</span></div>
                ${plan.discount > 0 ? `<div style="font-size: 0.85rem; color: var(--text-muted); text-decoration: line-through; margin-top: -0.5rem; margin-bottom: 0.5rem;">Original: $${plan.price}</div>` : ''}
                <div class="plan-divider"></div>
                <ul class="plan-features">
                    ${featuresListHtml}
                </ul>
                <div class="plan-actions">
                    <button class="btn-action edit" onclick="window.editPlan('${plan.id}')">Edit</button>
                    <button class="btn-action delete" onclick="window.deletePlan('${plan.id}')">Delete</button>
                </div>
            `;
            plansContainer.appendChild(card);
        });
    }

    // --- Render Wallets Logic ---
    function renderWallets() {
        const walletTbody = document.getElementById('wallet-methods-tbody');
        if (!walletTbody) return;

        walletTbody.innerHTML = '';
        walletsData.forEach(wallet => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${wallet.method}</strong></td>
                <td>${wallet.address}</td>
                <td>${wallet.type || '-'}</td>
                <td><span class="status-badge active">Active</span></td>
                <td>
                    <button class="btn-action delete" style="padding: 0.4rem 0.8rem;" onclick="window.deleteWallet('${wallet.id}')">Remove</button>
                </td>
            `;
            walletTbody.appendChild(tr);
        });
    }

    const toggleModal = (modalId, show) => {
        const m = document.getElementById(modalId);
        if (m) {
            if (show) m.classList.remove('hidden');
            else m.classList.add('hidden');
        }
    };

    // --- Plan Creation/Edit Modal Logic ---
    document.getElementById('btn-open-plan-modal')?.addEventListener('click', () => {
        currentEditPlanId = null;
        document.getElementById('plan-modal-title').textContent = 'Create New Plan';
        document.getElementById('plan-form').reset();
        toggleModal('plan-modal', true);
    });
    document.getElementById('plan-modal-close')?.addEventListener('click', () => toggleModal('plan-modal', false));

    document.getElementById('plan-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('plan-name').value;
        const price = parseFloat(document.getElementById('plan-price').value);
        const discount = parseInt(document.getElementById('plan-discount').value || '0', 10);
        const duration = document.getElementById('plan-duration').value;
        const featuresStr = document.getElementById('plan-features').value;

        const planObj = {
            name, price, discount, duration,
            features: featuresStr.split(',').map(s => s.trim()),
            featured: false
        };

        if (currentEditPlanId) {
            const { error } = await sb.from('plans').update(planObj).eq('id', currentEditPlanId);
            if (error) alert('Error updating plan: ' + error.message);
        } else {
            const { error } = await sb.from('plans').insert([planObj]);
            if (error) alert('Error creating plan: ' + error.message);
        }

        await loadDataFromSupabase();
        renderPlans();
        renderOverview();
        toggleModal('plan-modal', false);
        e.target.reset();
    });

    // --- Add Wallet Modal Logic ---
    document.getElementById('btn-open-wallet-modal')?.addEventListener('click', () => toggleModal('wallet-modal', true));
    document.getElementById('wallet-modal-close')?.addEventListener('click', () => toggleModal('wallet-modal', false));

    document.getElementById('wallet-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const method = document.getElementById('wallet-method').value;
        const address = document.getElementById('wallet-address').value;
        const type = document.getElementById('wallet-type').value;

        const { error } = await sb.from('wallets').insert([{
            method, address, type, status: 'active'
        }]);

        if (error) alert('Error adding wallet: ' + error.message);

        await loadDataFromSupabase();
        renderWallets();
        toggleModal('wallet-modal', false);
        e.target.reset();
    });

    // Modal Image Viewer Logic
    const imageModal = document.getElementById('image-modal');
    const fullImage = document.getElementById('proof-full-image');
    const closeModal = document.getElementById('image-modal-close');

    window.showProofImage = function (src) {
        if (imageModal && fullImage) {
            fullImage.src = src;
            imageModal.classList.remove('hidden');
        }
    };

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            imageModal.classList.add('hidden');
        });
    }

    if (imageModal) {
        imageModal.addEventListener('click', (e) => {
            if (e.target === imageModal) {
                imageModal.classList.add('hidden');
            }
        });
    }
});
