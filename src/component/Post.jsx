export default function Post({content , likes , loves}) {
  return (
    <div className="w-full bg-gray-400 p-3 rounded shadow mb-4">
      <h1>{content}</h1>
      <div className="w-full">
        <p>Like : {likes}</p>
        <p>Love : {loves}</p>
      </div>
    </div>
  );
}
