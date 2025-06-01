import { useEffect, useState } from 'react';
import cookie from 'js-cookie';

export function useAuth() {
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    const token = cookie.get('token');
    if (token) {
      setIsSignedIn(true);
    } else {
      setIsSignedIn(false);
    }
  }, []);

  return { isSignedIn };
}
