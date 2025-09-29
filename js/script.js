document.addEventListener('DOMContentLoaded', () => {
    // Verifica se estamos na página principal para rodar o script de swipe
    if (document.querySelector('.card-container')) {
        const cardContainer = document.querySelector('.card-container');
        const matchBtn = document.getElementById('match');
        const rejectBtn = document.getElementById('reject');

        const users = [
            { id: 1, name: 'Fernanda, 25', bio: 'Foco em hipertrofia 💪', img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1887&auto=format&fit=crop', gym: 'Bluefit - Centro' },
            { id: 2, name: 'Lucas, 28', bio: 'Treino funcional e cardio', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop', gym: 'Smart Fit - Ipanema' },
            { id: 3, name: 'Beatriz, 22', bio: 'Iniciante em Crossfit', img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop', gym: 'Crossfit Bota' },
            { id: 4, name: 'Ricardo, 30', bio: 'Corredor de fim de semana', img: 'https://images.unsplash.com/photo-1548690312-e3b511d5b111?q=80&w=1887&auto=format&fit=crop', gym: 'Bodytech - Jardins' },
            { id: 5, name: 'Mariana, 26', bio: 'Calistenia e flexibilidade', img: 'https://images.unsplash.com/photo-1554344728-77cf90d922a2?q=80&w=1887&auto=format&fit=crop', gym: 'Smart Fit - Copacabana' },
        ];

        let currentUserIndex = 0;
        let isDragging = false;
        let startX = 0;
        let currentCard = null;
        let likeIndicator, nopeIndicator;

        function createCard(user) {
            const card = document.createElement('div');
            card.classList.add('card');
            card.style.backgroundImage = `url('${user.img}')`;
            
            // ================== A CORREÇÃO ESTÁ AQUI ==================
            // Troquei "class." por "class="
            card.innerHTML = `
                <div class="swipe-indicator like">SIM</div>
                <div class="swipe-indicator nope">NÃO</div>
                <div class="card-info">
                    <h2>${user.name}</h2>
                    <p>${user.bio}</p>
                    <div class="card-gym">
                        <i class="material-icons">fitness_center</i> ${user.gym}
                    </div>
                </div>`;
            // ==========================================================
            return card;
        }

        function renderCards() {
            cardContainer.innerHTML = '';
            if (currentUserIndex < users.length) {
                currentCard = createCard(users[currentUserIndex]);
                cardContainer.appendChild(currentCard);
                
                likeIndicator = currentCard.querySelector('.like');
                nopeIndicator = currentCard.querySelector('.nope');

                addSwipeListeners(currentCard);
            } else {
                cardContainer.innerHTML = '<p class="end-message">Você viu todos os perfis.</p>';
            }
        }
        
        function addSwipeListeners(card) {
            card.addEventListener('mousedown', dragStart);
            card.addEventListener('touchstart', dragStart, { passive: true });
            document.addEventListener('mousemove', dragging);
            document.addEventListener('touchmove', dragging, { passive: true });
            document.addEventListener('mouseup', dragEnd);
            document.addEventListener('touchend', dragEnd);
        }

        function dragStart(e) {
            if (!currentCard) return;
            isDragging = true;
            startX = e.pageX || e.touches[0].pageX;
            currentCard.classList.add('dragging');
        }

        function dragging(e) {
            if (!isDragging || !currentCard) return;
            
            const currentX = e.pageX || e.touches[0].pageX;
            const diffX = currentX - startX;
            const rotation = diffX / 20;
            const opacity = Math.min(Math.abs(diffX) / 100, 1);

            if (diffX > 0) {
                likeIndicator.style.opacity = opacity;
                nopeIndicator.style.opacity = 0;
            } else {
                nopeIndicator.style.opacity = opacity;
                likeIndicator.style.opacity = 0;
            }

            currentCard.style.transform = `translateX(${diffX}px) rotate(${rotation}deg)`;
        }

        function dragEnd(e) {
            if (!isDragging || !currentCard) return;

            likeIndicator.style.opacity = 0;
            nopeIndicator.style.opacity = 0;

            const currentX = e.pageX || e.changedTouches[0].pageX;
            const diffX = currentX - startX;
            const decisionThreshold = 100;

            if (Math.abs(diffX) > decisionThreshold) {
                const action = diffX > 0 ? 'match' : 'reject';
                swipeCard(action);
            } else {
                currentCard.style.transform = 'translateX(0) rotate(0)';
            }
            
            currentCard.classList.remove('dragging');
            isDragging = false;
        }

        function swipeCard(action) {
            if (!currentCard) return;

            const rotation = action === 'match' ? '15deg' : '-15deg';
            const translateX = action === 'match' ? '150%' : '-150%';
            
            currentCard.style.transform = `translateX(${translateX}) rotate(${rotation})`;
            currentCard.style.opacity = '0';
            
            setTimeout(() => {
                currentUserIndex++;
                renderCards();
            }, 300);
        }

        rejectBtn.addEventListener('click', () => swipeCard('reject'));
        matchBtn.addEventListener('click', () => swipeCard('match'));

        renderCards();
    }
});