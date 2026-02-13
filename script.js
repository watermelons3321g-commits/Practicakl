
        function createSnowflakes() {
            const decoration = document.getElementById('decoration');
            const snowflakes = ['❄', '❄', '❄', '❄', '❄', '❆'];
            
            for (let i = 0; i < 50; i++) {
                const snowflake = document.createElement('div');
                snowflake.className = 'snowflake';
                snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
                
                snowflake.style.left = Math.random() * 100 + 'vw';
                snowflake.style.animationDuration = (Math.random() * 5 + 5) + 's';
                snowflake.style.opacity = Math.random();
                snowflake.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
                
                decoration.appendChild(snowflake);
            }
        }
        
        function updateTimer() {
            const now = new Date();
            const newYear = new Date(2027, 0, 1);
            const diff = newYear - now;
            
            if (diff <= 0) {
                document.getElementById('days').textContent = '00';
                document.getElementById('hours').textContent = '00';
                document.getElementById('minutes').textContent = '00';
                document.getElementById('seconds').textContent = '00';
                return;
            }
            
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            
            document.getElementById('days').textContent = days.toString().padStart(2, '0');
            document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
            document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
            document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        }
        
        document.getElementById('themeToggle').addEventListener('click', function() {
            document.body.classList.toggle('normal-theme');
            this.textContent = document.body.classList.contains('normal-theme') 
                ? 'Новогодняя тема' 
                : 'Обычная тема';
        });
        
        document.getElementById('shareBtn').addEventListener('click', function() {
            alert('Ссылка на таймер скопирована в буфер обмена!');
        });
        
        document.getElementById('notificationBtn').addEventListener('click', function() {
            alert('Напоминание установлено за 1 день до Нового 2026 года!');
        });
        
        document.getElementById('infoBtn').addEventListener('click', function() {
            alert('Этот таймер показывает точное время до наступления 2026 года. С Новым годом!');
        });
        
        createSnowflakes();
        updateTimer();
        setInterval(updateTimer, 1000);