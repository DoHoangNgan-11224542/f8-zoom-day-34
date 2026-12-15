function CommentsList() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [body, setBody] = React.useState("");
  const [comments, setComments] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");

  const getRandomTime = () => {
    const times = [
      "2 giờ trước",
      "5 giờ trước",
      "1 ngày trước",
      "2 ngày trước",
      "3 ngày trước",
    ];

    return times[Math.floor(Math.random() * times.length)];
  };

  React.useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments?postId=1")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Không thể tải bình luận.");
        }
        return res.json();
      })
      .then((data) => {
        const formattedComments = data.map((comment) => ({
          ...comment,
          time: getRandomTime(),
        }));
        setComments(formattedComments);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handleBodyChange = (e) => {
    setBody(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !body.trim()) {
      return;
    }
    const maxId = comments.reduce(
      (max, comment) => Math.max(max, comment.id),
      0,
    );
    const newComment = {
      id: maxId + 1,
      name: name.trim(),
      email: email.trim(),
      body: body.trim(),
      time: "Vừa xong",
    };
    setComments((prevComments) => [newComment, ...prevComments]);
    setName("");
    setEmail("");
    setBody("");
  };

  return (
    <div className="comments-container">
      <form className="comment-form" onSubmit={handleSubmit}>
        <h2>Viết bình luận</h2>
        <label htmlFor="name">Tên của bạn</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Nhập tên..."
          required
        />
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={handleEmailChange}
          placeholder="Nhập email..."
          required
        />
        <label htmlFor="body">Nội dung bình luận</label>
        <textarea
          id="body"
          value={body}
          onChange={handleBodyChange}
          placeholder="Để lại bình luận..."
          rows="4"
          required
        />
        <button type="submit" className="btn-submit">
          Thêm bình luận
        </button>
      </form>
      <section className="comment-section">
        <h2>
          Bình luận
          <span className="comment-count">{comments.length}</span>
        </h2>
        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p className="loading-text">Đang tải bình luận...</p>
          </div>
        )}
        {!loading && error && <p className="error-message">{error}</p>}
        {!loading && !error && (
          <ul className="comment-list">
            {comments.map((comment) => (
              <li key={comment.id} className="comment-item">
                <img
                  className="comment-avatar"
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(comment.name)}&background=random`}
                  alt={`Avatar của ${comment.name}`}
                />
                <div className="comment-content">
                  <div className="comment-header">
                    <div>
                      <h3>{comment.name}</h3>
                      <p className="comment-email">{comment.email}</p>
                    </div>
                    <span className="comment-time">{comment.time}</span>
                  </div>
                  <p className="comment-body">{comment.body}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

const app = (
  <>
    <header className="page-header">
      <h1>Comment List</h1>
    </header>
    <main>
      <CommentsList />
    </main>
  </>
);

const root = ReactDOM.createRoot(document.querySelector("#root"));

root.render(app);
