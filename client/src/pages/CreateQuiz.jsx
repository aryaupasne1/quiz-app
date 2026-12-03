import '../css/createQuiz.css';

const CreateQuiz = () => {
  return (
    <div className="create-quiz-wrapper">
      <form className="create-quiz-card">
        <h1 className="create-quiz-title">Create Quiz</h1>

        <div className="create-quiz-field">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="e.g. JavaScript Basics"
          />
        </div>

        <div className="create-quiz-field">
          <label htmlFor="img">Image path</label>
          <input
            type="text"
            id="img"
            name="img"
            placeholder="e.g. /images/js.png or https://..."
          />
        </div>

        <div className="create-quiz-field">
          <label htmlFor="category">Category</label>
          <input
            type="text"
            id="category"
            name="category"
            placeholder="e.g. Programming"
          />
        </div>

        <button type="submit" className="create-quiz-btn">Create Quiz</button>
      </form>
    </div>
  );
};

export default CreateQuiz;
