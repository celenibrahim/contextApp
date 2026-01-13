import React, { createContext, useState, useContext } from 'react';

//context creating
const UserContext = createContext();

//Provider (yayın kulesi)
export const UserProvider = ({ children }) => {
  //burası bizim globalde tutacağımız veri  (State)

  const [userInfo, setUserInfo] = useState(null);

  const saveUser = (name, job) => {
    setUserInfo({ name, job });
  };

  //Yayın başlangıcı
  return (
    <UserContext.Provider value={{ userInfo, saveUser }}>
      {children}
    </UserContext.Provider>
  );
};

//custom Hook
export const useUser = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
