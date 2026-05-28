const periods = {
            7: {
                chart: 'conic-gradient(#7958d3 0 30%, #e07be1 30% 60%, #f1b6e6 60% 100%)',
                value: '64%',
                label: 'engajamento',
                legend: [2, 3, 1],
                quiz: [2, 1],
                exercise: [2, 1],
                evaluation: 1,
                hours: [12, 2, 1],
                messages: [4, '-1']
            },
            15: {
                chart: 'conic-gradient(#7958d3 0 35%, #e07be1 35% 65%, #f1b6e6 65% 100%)',
                value: '73%',
                label: 'engajamento',
                legend: [3, 5, 2],
                quiz: [3, 2],
                exercise: [2, 2],
                evaluation: 1,
                hours: [16, 4, 2],
                messages: [6, '+1']
            },
            30: {
                chart: 'conic-gradient(#7958d3 0 40%, #e07be1 40% 70%, #f1b6e6 70% 100%)',
                value: '82%',
                label: 'engajamento',
                legend: [4, 8, 3],
                quiz: [3, 2],
                exercise: [3, 3],
                evaluation: 1,
                hours: [20, 5, 2],
                messages: [5, '−2']
            }
        };

        const buttons = document.querySelectorAll('.period-tabs button');
        const donutChart = document.getElementById('donutChart');
        const donutValue = document.getElementById('donutValue');
        const legend1Value = document.getElementById('legend1Value');
        const legend2Value = document.getElementById('legend2Value');
        const legend3Value = document.getElementById('legend3Value');
        const quizAnswered = document.getElementById('quizAnswered');
        const quizCorrect = document.getElementById('quizCorrect');
        const exerciseSolved = document.getElementById('exerciseSolved');
        const exerciseCorrect = document.getElementById('exerciseCorrect');
        const evaluationCount = document.getElementById('evaluationCount');
        const hoursClasses = document.getElementById('hoursClasses');
        const hoursExercises = document.getElementById('hoursExercises');
        const hoursQuizzes = document.getElementById('hoursQuizzes');
        const messageCount = document.getElementById('messageCount');
        const messageChange = document.getElementById('messageChange');

        function setPeriod(period) {
            const data = periods[period];
            donutChart.style.background = data.chart;
            donutValue.textContent = data.value;
            legend1Value.textContent = data.legend[0];
            legend2Value.textContent = data.legend[1];
            legend3Value.textContent = data.legend[2];
            quizAnswered.textContent = data.quiz[0];
            quizCorrect.textContent = data.quiz[1];
            exerciseSolved.textContent = data.exercise[0];
            exerciseCorrect.textContent = data.exercise[1];
            evaluationCount.textContent = data.evaluation;
            hoursClasses.textContent = data.hours[0];
            hoursExercises.textContent = data.hours[1];
            hoursQuizzes.textContent = data.hours[2];
            messageCount.textContent = data.messages[0];
            messageChange.textContent = data.messages[1];
        }

        buttons.forEach(button => {
            button.addEventListener('click', () => {
                buttons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                setPeriod(button.dataset.period);
            });
        });

        setPeriod(30);