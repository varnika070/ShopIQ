import { useState, useCallback, useEffect } from 'react';
import { db, auth } from '../services/firebase';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

export const useLoyalty = () => {
  const [loyaltyData, setLoyaltyData] = useState({ points: 0, level: 'Bronze', badges: [], history: [] });

  useEffect(() => {
    if (!auth.currentUser) return;
    const uid = auth.currentUser.uid;
    const docRef = doc(db, 'users', uid, 'loyalty', 'data');
    
    const unsubscribe = onSnapshot(docRef, (snap) => {
      if (snap.exists()) {
        setLoyaltyData(snap.data());
      }
    });

    return unsubscribe;
  }, []);

  const addPurchasePoints = useCallback(async (amount) => {
    if (!auth.currentUser) return;
    const uid = auth.currentUser.uid;
    const pointsToAdd = Math.floor(amount / 10);
    const newPoints = loyaltyData.points + pointsToAdd;
    
    let level = 'Bronze';
    if (newPoints >= 5000) level = 'Platinum';
    else if (newPoints >= 2000) level = 'Gold';
    else if (newPoints >= 500) level = 'Silver';

    const docRef = doc(db, 'users', uid, 'loyalty', 'data');
    
    // In real app, run as transaction
    await setDoc(docRef, {
      points: newPoints,
      level,
      badges: [...loyaltyData.badges, ...(loyaltyData.badges.includes('First Purchase') ? [] : ['First Purchase'])],
      history: [...loyaltyData.history, { date: new Date().toISOString(), points: pointsToAdd, reason: 'Purchase' }]
    }, { merge: true });
  }, [loyaltyData]);

  const awardBadge = useCallback(async (badgeName) => {
    if (!auth.currentUser) return;
    if (loyaltyData.badges.includes(badgeName)) return;
    const docRef = doc(db, 'users', auth.currentUser.uid, 'loyalty', 'data');
    await setDoc(docRef, { badges: [...loyaltyData.badges, badgeName] }, { merge: true });
  }, [loyaltyData]);

  return { loyaltyData, addPurchasePoints, awardBadge };
};
