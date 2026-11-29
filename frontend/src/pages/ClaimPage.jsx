import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ClaimForm from "../components/ClaimForm";
import ClaimList from "../components/ClaimList";
import {
  getMyClaims,
  getAllClaims,
  updateClaimStatus,
  recoverClaim,
} from "../claimApi";
import "./ClaimPage.css";

export default function ClaimPage() {
  const { isAdmin } = useAuth();
  const [claims, setClaims] = useState([]);
  const [error, setError] = useState("");

  const loadClaims = async () => {
    try {
      setError("");
      setClaims(isAdmin ? await getAllClaims() : await getMyClaims());
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadClaims();
  }, [isAdmin]);

  const changeStatus = async (id, status, adminMessage) => {
    try {
      await updateClaimStatus(id, status, adminMessage);
      await loadClaims();
    } catch (err) {
      setError(err.message);
    }
  };

  const recoverItem = async (id, handoverNote) => {
    try {
      await recoverClaim(id, handoverNote);
      await loadClaims();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Navbar />
      <main className="claim-page">
        <div className="container">
          <h1>Claim and Recovery</h1>
          <p className="claim-subtitle">
            {isAdmin
              ? "Review claims, send a message to the claimant and mark items as recovered."
              : "Submit a claim and track the recovery of your lost item."}
          </p>

          {error && <p className="claim-error">{error}</p>}

          {!isAdmin && <ClaimForm onCreated={loadClaims} />}

          <ClaimList
            claims={claims}
            onStatusChange={changeStatus}
            onRecover={recoverItem}
            isAdmin={isAdmin}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}