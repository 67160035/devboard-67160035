function PostCount({ count }) {
  return (
    <p style={{ color: "#718096", fontSize: "0.9rem", marginBottom: "1rem" }}>
      โพสต์ทั้งหมด: <strong>{count}</strong> รายการ
    </p>
  );
}

export default PostCount;
