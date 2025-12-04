document.addEventListener('DOMContentLoaded', () => {
    // Hero Image Slider Logic
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    if (slides.length > 0) {
        setInterval(nextSlide, 5000); // Change every 5 seconds
    }

    // Modal Logic
    const modal = document.getElementById('paymentModal');
    const closeBtn = document.querySelector('.close-modal');
    const buyBtns = document.querySelectorAll('.buy-btn');
    const selectedItemEl = document.getElementById('selectedItem');
    const itemPriceEl = document.getElementById('itemPrice');
    const paymentDetails = document.getElementById('paymentDetails');

    // Open Modal
    buyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.getAttribute('data-item');
            const price = btn.getAttribute('data-price');
            
            selectedItemEl.textContent = `Item: ${item}`;
            itemPriceEl.textContent = `Price: $${price}`;
            
            modal.style.display = 'block';
            paymentDetails.style.display = 'none'; // Reset details
        });
    });

    // Close Modal
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Payment Method Selection
    const methodBtns = document.querySelectorAll('.method-btn');
    
    methodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const method = btn.getAttribute('data-method');
            paymentDetails.style.display = 'block';
            
            let content = '';
            
            switch(method) {
                case 'bank':
                    content = `
                        <h3>Bank Transfer Details</h3>
                        <p>Please transfer the total amount to the following account:</p>
                        <div class="bank-details">
                            <p><strong>Account Number:</strong> 0732909669</p>
                            <p><strong>Bank:</strong> Iron Bank</p>
                            <p><strong>Reference:</strong> Your Name</p>
                        </div>
                        <p style="margin-top: 1rem; font-size: 0.9rem; color: #888;">*Proof of payment may be required.</p>
                    `;
                    break;
                case 'card':
                    content = `
                        <h3>Credit Card Payment</h3>
                        <form style="display: grid; gap: 1rem; margin-top: 1rem;">
                            <input type="text" placeholder="Card Number" style="padding: 0.8rem; background: #333; border: 1px solid #444; color: white; border-radius: 5px;">
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                                <input type="text" placeholder="MM/YY" style="padding: 0.8rem; background: #333; border: 1px solid #444; color: white; border-radius: 5px;">
                                <input type="text" placeholder="CVC" style="padding: 0.8rem; background: #333; border: 1px solid #444; color: white; border-radius: 5px;">
                            </div>
                            <button type="button" class="btn-primary" style="width: 100%;">Pay Now</button>
                        </form>
                    `;
                    break;
                case 'web3':
                    content = `
                        <h3>Web3 / Crypto Payment</h3>
                        <div style="text-align: center; margin-top: 1rem;">
                            <i class="fa-brands fa-bitcoin" style="font-size: 3rem; color: #f7931a; margin-bottom: 1rem;"></i>
                            <p>Send USDT/ETH to:</p>
                            <div class="bank-details" style="margin-top: 0.5rem;">
                                <p style="font-size: 0.8rem; word-break: break-all;">0x1234...abcd</p>
                            </div>
                            <button class="btn-secondary" style="margin-top: 1rem; width: 100%;">Connect Wallet</button>
                        </div>
                    `;
                    break;
            }
            
            paymentDetails.innerHTML = content;
        });
    });

    // Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'rgba(0,0,0,0.95)';
                navLinks.style.padding = '2rem';
                navLinks.style.textAlign = 'center';
            }
        });
    }
});
