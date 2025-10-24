import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 thêm dòng này
import styles from "./Blog.module.css";

export const Blog = () => {
  const navigate = useNavigate(); // 👈 khởi tạo hook điều hướng

  // Danh sách bài viết mẫu ban đầu
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "Giới thiệu về React Hooks",
      date: "2025-10-10",
      content:
        "React Hooks giúp bạn viết component ngắn gọn mà không cần class. Hook phổ biến nhất là useState và useEffect.",
      tags: ["React", "Frontend"],
    },
    {
      id: 2,
      title: "Nguyên tắc cơ bản trong UX/UI Design",
      date: "2025-09-25",
      content:
        "UX/UI ảnh hưởng trực tiếp đến trải nghiệm người dùng. Bài viết này chia sẻ 5 nguyên tắc cơ bản khi thiết kế giao diện.",
      tags: ["UX/UI", "Design"],
    },
    {
      id: 3,
      title: "Machine Learning cơ bản",
      date: "2025-08-20",
      content:
        "Machine Learning là nhánh của AI, giúp máy tính học từ dữ liệu và đưa ra dự đoán. Bài viết này nói về các mô hình cơ bản.",
      tags: ["AI", "Machine Learning"],
    },
  ]);

  // Trạng thái bài viết mới
  const [newPost, setNewPost] = useState({
    title: "",
    date: "",
    content: "",
    tags: "",
  });

  const [selectedTag, setSelectedTag] = useState("All");

  const allTags = ["All", ...new Set(posts.flatMap((p) => p.tags))];

  const handleAddPost = (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.date || !newPost.content) return;

    const tagsArray = newPost.tags
      ? newPost.tags.split(",").map((tag) => tag.trim())
      : [];

    const newEntry = {
      id: posts.length + 1,
      ...newPost,
      tags: tagsArray,
    };

    setPosts([newEntry, ...posts]);
    setNewPost({ title: "", date: "", content: "", tags: "" });
  };

  const filteredPosts =
    selectedTag === "All"
      ? posts
      : posts.filter((p) => p.tags.includes(selectedTag));

  return (
    <section id="blog" className={styles.container}>
      {/* 🔙 Nút trở về Home */}
      <button
        className={styles.homeBtn}
        onClick={() => navigate("/")}
      >
        <span className={styles.icon}>🏠</span>
        <span className={styles.text}>Home</span>
      </button>


      <h2 className={styles.title}>Blog – Hồng Duyên</h2>
      <p className={styles.subtitle}>Chia sẻ kiến thức & công nghệ 💻</p>

      {/* Form thêm bài viết */}
      <form className={styles.form} onSubmit={handleAddPost}>
        <input
          type="text"
          placeholder="Tiêu đề bài viết"
          value={newPost.title}
          onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
          required
        />
        <input
          type="date"
          value={newPost.date}
          onChange={(e) => setNewPost({ ...newPost, date: e.target.value })}
          required
        />
        <textarea
          placeholder="Nội dung bài viết..."
          value={newPost.content}
          onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Tags (cách nhau bằng dấu phẩy, ví dụ: React,Frontend)"
          value={newPost.tags}
          onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
        />
        <button type="submit" className={styles.submitBtn}>
          Đăng bài viết
        </button>
      </form>

      {/* Bộ lọc theo chủ đề */}
      <div className={styles.filter}>
        {allTags.map((tag) => (
          <button
            key={tag}
            className={`${styles.tagButton} ${
              selectedTag === tag ? styles.active : ""
            }`}
            onClick={() => setSelectedTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Danh sách bài viết */}
      <div className={styles.posts}>
        {filteredPosts.length === 0 ? (
          <p className={styles.empty}>Không có bài viết nào.</p>
        ) : (
          filteredPosts.map((post) => (
            <div key={post.id} className={styles.postCard}>
              <h3 className={styles.postTitle}>{post.title}</h3>
              <p className={styles.postDate}>
                📅 {new Date(post.date).toLocaleDateString("vi-VN")}
              </p>
              <p className={styles.postContent}>{post.content}</p>
              <div className={styles.tagList}>
                {post.tags.map((tag, i) => (
                  <span key={i} className={styles.tag}>
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};
