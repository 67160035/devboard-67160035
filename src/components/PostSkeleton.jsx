function PostSkeleton() {
  const skeletonItem = (
    <div
      style={{
        border: "1px solid #e2e8f0",
        borderRadius: "8px",
        padding: "1rem",
        marginBottom: "1rem",
        background: "white",
      }}
    >
      {/* ส่วน Title หลอก */}
      <div
        style={{
          height: "20px",
          width: "60%",
          background: "#e2e8f0",
          borderRadius: "4px",
          marginBottom: "10px",
        }}
      ></div>
      {/* ส่วน Body หลอก */}
      <div
        style={{
          height: "14px",
          width: "100%",
          background: "#f1f5f9",
          borderRadius: "4px",
          marginBottom: "6px",
        }}
      ></div>
      <div
        style={{
          height: "14px",
          width: "80%",
          background: "#f1f5f9",
          borderRadius: "4px",
        }}
      ></div>
    </div>
  );

  return (
    <div>
      {/* Render ก้อนสีเทา 3 ก้อน */}
      {[1, 2, 3].map((i) => (
        <div key={i}>{skeletonItem}</div>
      ))}
    </div>
  );
}

export default PostSkeleton;
