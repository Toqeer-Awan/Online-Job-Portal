import Navbar from "./Compnent/Navbar";
import Header from "./Compnent/Header";
import SearchBar from "./Compnent/Searchbar";
import JobCard from "./Compnent/JobCard";
import { useEffect, useState } from "react";
import { collection, query, orderBy, where, getDocs } from "firebase/firestore";
import { db } from "./firebase.config";

function App() {
  const [jobs, setJobs] = useState([]);
  const [customSearch, setCustomSearch] = useState(false);

  // fetch all jobs (no filters)
  const fetchJobs = async () => {
    try {
      setCustomSearch(false);
      const jobsRef = collection(db, "jobs");
      const q = query(jobsRef, orderBy("postedOn", "desc"));
      const querySnapshot = await getDocs(q);

      const fetchedJobs = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        postedOn: doc.data().postedOn?.toDate?.() || new Date(),
      }));

      setJobs(fetchedJobs);
    } catch (error) {
      console.error("Error fetching jobs:", error.message);
    }
  };

  // fetch jobs with filters, dynamically applying only non-empty filters
  const fetchJobsCustom = async (criteria) => {
    try {
      setCustomSearch(true);

      const jobsRef = collection(db, "jobs");

      // Start with jobsRef
      let q = jobsRef;

      // Add filters conditionally
      if (criteria.title) {
        q = query(q, where("title", "==", criteria.title));
      }
      if (criteria.type) {
        q = query(q, where("type", "==", criteria.type));
      }
      if (criteria.experience) {
        q = query(q, where("experience", "==", criteria.experience));
      }
      if (criteria.location) {
        q = query(q, where("location", "==", criteria.location));
      }

      // Add ordering last
      q = query(q, orderBy("postedOn", "desc"));

      const querySnapshot = await getDocs(q);

      const filteredJobs = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        postedOn: doc.data().postedOn?.toDate?.() || new Date(),
      }));

      setJobs(filteredJobs);
    } catch (error) {
      console.error("Error fetching filtered jobs:", error.message);
      // If Firestore throws index error, follow its URL to create index
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div>
      <Navbar />
      <Header />
      <SearchBar fetchJobsCustom={fetchJobsCustom} />

      {customSearch && (
        <div className="flex justify-end pr-10 mb-2">
          <button
            onClick={fetchJobs}
            className="bg-blue-500 px-10 py-2 rounded-md text-white"
          >
            Clear Filters
          </button>
        </div>
      )}

      {jobs.length === 0 ? (
        <p className="text-center mt-10 text-gray-600">No job postings found.</p>
      ) : (
        jobs.map((job) => <JobCard key={job.id} {...job} />)
      )}
    </div>
  );
}

export default App;
