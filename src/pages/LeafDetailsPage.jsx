import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getLeafById } from "../services/leafService";
import { updateProgress } from "../services/progressService";
import { ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";

const LeafDetailsPage = () => {
  const { leafId, branchId } = useParams();
  const navigate = useNavigate();
  const [leaf, setLeaf] = useState(null);
  const [loading, setLoading] = useState(true);
  const [videoLoading, setVideoLoading] = useState(true);
  const [marking, setMarking] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const fetchLeaf = async () => {
      try {
        const leafData = await getLeafById(leafId);
        setLeaf(leafData);
      } catch (err) {
        console.error("❌ Failed to fetch leaf:", err);
      } finally {
        setLoading(false);
      }
    };
    if (leafId) fetchLeaf();
  }, [leafId]);

  const handleMarkCompleted = async () => {
    if (!branchId || !leafId) return;
    try {
      setMarking(true);
      await updateProgress({
        branchId,
        completedLeafIds: [leafId],
      });
      setCompleted(true);
    } catch (err) {
      console.error("❌ Failed to update progress:", err);
    } finally {
      setMarking(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin text-green-600" size={32} />
        <span className="ml-3 text-green-700 font-medium">Loading leaf...</span>
      </div>
    );
  }

  if (!leaf) return <p className="p-4">Leaf not found.</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-green-700 mb-6"
      >
        <ArrowLeft size={20} /> Back
      </button>

      <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
        <h1 className="text-3xl font-bold text-green-700 flex items-center gap-2">
          {leaf.title}
          {completed && (
            <CheckCircle2 className="text-green-600" size={24} />
          )}
        </h1>
        <p className="text-gray-700 leading-relaxed">{leaf.description}</p>

        {/* Local Video */}
        {leaf.videoUrl && (
          <div className="mt-4 relative">
            {videoLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 rounded-lg">
                <Loader2 className="animate-spin text-green-600" size={28} />
                <span className="mt-2 text-green-700 text-sm">Loading video...</span>
              </div>
            )}
            <video
              src={leaf.videoUrl}
              controls
              className="w-full rounded-lg border"
              onLoadedData={() => setVideoLoading(false)}
              onError={(e) => console.error("❌ Video failed to load:", leaf.videoUrl, e)}
              onEnded={handleMarkCompleted} // ✅ mark progress when finished
            />
          </div>
        )}

        {/* YouTube Video */}
        {leaf.youTubeVideoId && (
          <div className="mt-4 w-full h-64 md:h-96">
            <iframe
              className="w-full h-full rounded-lg border"
              src={`https://www.youtube.com/embed/${leaf.youTubeVideoId}`}
              title={leaf.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              onLoad={() => setVideoLoading(false)}
            />
            {/* For YouTube, you'd need a manual "Mark Completed" button */}
          </div>
        )}

        {/* Text content */}
        {leaf.textContent && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border">
            <h2 className="text-xl font-semibold mb-2">Content</h2>
            <p className="text-gray-800 whitespace-pre-line">{leaf.textContent}</p>
          </div>
        )}

        {/* Manual completion button (especially for YouTube) */}
        {!completed && (
          <button
            onClick={handleMarkCompleted}
            disabled={marking}
            className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg disabled:opacity-50"
          >
            {marking ? "Marking..." : "Mark as Completed"}
          </button>
        )}
      </div>
    </div>
  );
};

export default LeafDetailsPage;
