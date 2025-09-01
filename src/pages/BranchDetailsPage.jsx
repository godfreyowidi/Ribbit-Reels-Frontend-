import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBranchById } from "../services/branchService";
import { createManualLeaf, createYouTubeLeaf, searchYouTube } from "../services/leafService";
import { ArrowLeft } from "lucide-react";

const BranchDetailsPage = () => {
  const { branchId } = useParams();
  const navigate = useNavigate();

  const [branch, setBranch] = useState(null);
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  // manual leaf form
  const [newLeafTitle, setNewLeafTitle] = useState("");
  const [newLeafDescription, setNewLeafDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [creating, setCreating] = useState(false);

  // YT search
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [addingYouTube, setAddingYouTube] = useState(false);
  const [youtubeMessage, setYoutubeMessage] = useState("");

  const dropdownRef = useRef(null);

  useEffect(() => {
    const fetchBranchData = async () => {
      try {
        const branchRes = await getBranchById(branchId);
        setBranch(branchRes.data);
        setLeaves(branchRes.data.leafs || []);
      } catch (err) {
        console.error("❌ Failed to fetch branch data:", err);
      } finally {
        setLoading(false);
      }
    };

    if (branchId) fetchBranchData();
  }, [branchId]);

  // close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setSearchResults([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // manual Leaf creation
  const handleCreateLeaf = async (e) => {
  e.preventDefault();
  if (!newLeafTitle.trim()) return;

  setCreating(true);
    try {
      const formData = new FormData();
      formData.append("BranchId", branchId);
      formData.append("Title", newLeafTitle);
      formData.append("Description", newLeafDescription);
      formData.append("Order", leaves.length + 1);
      if (videoFile) formData.append("VideoFile", videoFile);
      if (!videoFile) { alert("Please select a video file"); setCreating(false); return; }

      const res = await createManualLeaf(branchId, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setLeaves((prev) => [...prev, res.data]);
      setNewLeafTitle("");
      setNewLeafDescription("");
      setVideoFile(null);

      alert("Leaf added successfully!"); 
    } catch (err) {
      console.error("❌ Failed to create leaf:", err);
      alert("Failed to add leaf. Check devtools for details.");
    } finally {
      setCreating(false);
    }
  };


  // YT search
  const handleSearchYouTube = async () => {
    if (!searchQuery.trim()) return;
    try {
      const results = await searchYouTube(searchQuery);
      setSearchResults(results);
    } catch (err) {
      console.error("YouTube search failed:", err);
    }
  };

  // add YT leaf
const handleAddYouTubeLeaf = async (videoId) => {
  setAddingYouTube(true);
  setYoutubeMessage("");

  const payload = { branchId, videoId };
  console.log("Adding YouTube leaf with payload:", payload);

    try {
      const res = await createYouTubeLeaf(branchId, videoId);
      console.log("YouTube leaf created:", res.data);

      setLeaves((prev) => [...prev, res.data]);
      setSearchResults((prev) => prev.filter((v) => v.videoId !== videoId));
      setYoutubeMessage("YouTube video added successfully! ✅");
    } catch (err) {
      console.error("Failed to add YouTube leaf:", err.response?.data || err);
      setYoutubeMessage("Failed to add YouTube video");
    } finally {
      setAddingYouTube(false);
    }
  };


  if (loading) return <p className="p-4">Loading branch...</p>;
  if (!branch) return <p className="p-4">Branch not found.</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate("/admin/branches")}
        className="flex items-center gap-2 text-gray-600 hover:text-green-700 mb-6"
      >
        <ArrowLeft size={20} />
        Back to Branches
      </button>

      {/* Branch Card */}
      <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
        <h1 className="text-3xl font-bold text-green-700">{branch.title}</h1>
        <p className="text-gray-700 leading-relaxed">{branch.description}</p>

        <div className="text-sm text-gray-500 border-b pb-2">
          Total leaves: <span className="font-medium">{leaves.length}</span>
        </div>

        {/* Manual Leaf Form */}
        <form
          onSubmit={handleCreateLeaf}
          className="mt-6 bg-gray-50 p-4 rounded-lg shadow-sm space-y-3"
        >
          <h2 className="text-lg font-semibold text-green-700">
            Add New Leaf (Manual Upload)
          </h2>
          <input
            type="text"
            value={newLeafTitle}
            onChange={(e) => setNewLeafTitle(e.target.value)}
            placeholder="Leaf title"
            className="w-full p-2 border rounded"
          />
          <textarea
            value={newLeafDescription}
            onChange={(e) => setNewLeafDescription(e.target.value)}
            placeholder="Leaf description"
            className="w-full p-2 border rounded"
          />
          <div className="mt-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Upload Video
            </label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVideoFile(e.target.files[0])}
              className="block w-full text-sm text-gray-500
                         file:mr-4 file:py-2 file:px-4
                         file:rounded-full file:border-0
                         file:text-sm file:font-semibold
                         file:bg-green-50 file:text-green-700
                         hover:file:bg-green-100
                         cursor-pointer"
            />
          </div>
          <button
            type="submit"
            disabled={creating}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
          >
            {creating ? "Creating..." : "Create Leaf"}
          </button>
        </form>

        <div className="mt-8 bg-gray-50 p-4 rounded-lg shadow-sm space-y-3 relative">
          <h2 className="text-lg font-semibold text-green-700">Search YouTube</h2>
          <div className="flex gap-2 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearchYouTube();
              }}
              placeholder="Search for videos..."
              className="flex-1 p-2 border rounded"
            />
            <button
              onClick={handleSearchYouTube}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Search
            </button>
          </div>

          {searchResults.length > 0 && (
            <div
              ref={dropdownRef}
              className="absolute left-0 right-0 mt-1 bg-white border rounded-lg shadow-lg max-h-80 
                        overflow-y-auto z-10"
            >
              {searchResults.map((video) => (
                <div
                  key={video.videoId}
                  className="flex items-center p-2 hover:bg-gray-50 cursor-pointer"
                >
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="w-20 h-14 object-cover rounded mr-3"
                  />
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
                      {video.title}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-1">
                      {video.description}
                    </p>
                  </div>
                  <button
                    onClick={() => handleAddYouTubeLeaf(video.videoId)}
                    className="ml-3 px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                    disabled={addingYouTube}
                  >
                    {addingYouTube ? "Adding..." : "Add"}
                  </button>
                </div>
              ))}
            </div>
          )}

          {youtubeMessage && (
            <p className={`text-sm mt-2 ${youtubeMessage.includes("successfully") ? "text-green-600" : "text-red-600"}`}>
              {youtubeMessage}
            </p>
          )}

          {searchResults.length === 0 && searchQuery && !youtubeMessage && (
            <p className="text-sm text-gray-500 mt-2">No results found.</p>
          )}
        </div>

        {leaves.length > 0 && (
          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-3 text-green-600">
              Included Leaves
            </h2>
            <ul className="list-disc pl-6 space-y-1 text-gray-800">
              {leaves.map((leaf) => (
                <li
                  key={leaf.id}
                  onClick={() =>
                    navigate(`/admin/branches/${branchId}/leaves/${leaf.id}`)
                  }
                  className="cursor-pointer hover:text-green-600"
                >
                  {leaf.title}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default BranchDetailsPage;
