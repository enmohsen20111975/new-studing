import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';

function QuizCard({ quiz }) {
    const { t } = useTranslation();
    const { title, subject, grade, difficulty, quiz_type, question_count }
} quiz } {
    return (
        <Link to={`/quiz/${quiz.id}`} className="block">
        </div>
    );
}

export default QuizCard;
