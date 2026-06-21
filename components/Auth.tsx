
// import React, { useState } from 'react';
// import { Mail, Lock, User as UserIcon, Loader2, CheckCircle } from 'lucide-react';
// import { Button } from './Button';
// import { signIn, signUp, signInWithGoogle } from '../services/authService';
// import { UserProfile } from '../types';

// interface AuthProps {
//   onAuthSuccess: (profile: UserProfile) => void;
// }

// type Mode = 'signin' | 'signup';

// const Auth: React.FC<AuthProps> = ({ onAuthSuccess }) => {
//   const [mode, setMode] = useState<Mode>('signin');
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [signupSuccess, setSignupSuccess] = useState(false);

//   const resetMessages = () => {
//     setError('');
//   };

//   const switchMode = (newMode: Mode) => {
//     setMode(newMode);
//     resetMessages();
//     setSignupSuccess(false);
//     setPassword('');
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     resetMessages();
//     setLoading(true);

//     if (mode === 'signup') {
//       const result = await signUp(name.trim(), email.trim(), password);
//       setLoading(false);
//       if (result.success) {
//         setSignupSuccess(true);
//       } else {
//         setError(result.error || 'Could not create account.');
//       }
//       return;
//     }

//     // Sign in
//     const result = await signIn(email.trim(), password);
//     setLoading(false);
//     if (result.success && result.profile) {
//       onAuthSuccess(result.profile);
//     } else {
//       setError(result.error || 'Could not sign in.');
//     }
//   };

//   const handleGoogleSignIn = async () => {
//     resetMessages();
//     setLoading(true);
//     const result = await signInWithGoogle();
//     setLoading(false);
//     if (result.success && result.profile) {
//       onAuthSuccess(result.profile);
//     } else {
//       setError(result.error || 'Google sign-in failed.');
//     }
//   };

//   if (signupSuccess) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
//         <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
//           <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
//             <CheckCircle size={32} />
//           </div>
//           <h2 className="text-xl font-bold text-gray-800 mb-2">Check your email</h2>
//           <p className="text-gray-600 mb-6">
//             We've sent a verification link to <span className="font-medium">{email}</span>.
//             Click the link, then come back here and sign in.
//           </p>
//           <Button fullWidth onClick={() => switchMode('signin')}>Go to Sign In</Button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
//       <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
//         <div className="text-center mb-6">
//           <h1 className="text-2xl font-bold text-green-700">MH Mart</h1>
//           <p className="text-gray-500 text-sm mt-1">Kalash Crockery</p>
//         </div>

//         {/* Tab Toggle */}
//         <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
//           <button
//             type="button"
//             onClick={() => switchMode('signin')}
//             className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${
//               mode === 'signin' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'
//             }`}
//           >
//             Sign In
//           </button>
//           <button
//             type="button"
//             onClick={() => switchMode('signup')}
//             className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${
//               mode === 'signup' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'
//             }`}
//           >
//             Sign Up
//           </button>
//         </div>

//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-3 py-2 mb-4">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {mode === 'signup' && (
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
//               <div className="relative">
//                 <UserIcon className="absolute left-3 top-2.5 text-gray-400" size={18} />
//                 <input
//                   type="text"
//                   required
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
//                   placeholder="Your name"
//                 />
//               </div>
//             </div>
//           )}

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
//             <div className="relative">
//               <Mail className="absolute left-3 top-2.5 text-gray-400" size={18} />
//               <input
//                 type="email"
//                 required
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
//                 placeholder="you@example.com"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
//             <div className="relative">
//               <Lock className="absolute left-3 top-2.5 text-gray-400" size={18} />
//               <input
//                 type="password"
//                 required
//                 minLength={6}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
//                 placeholder="••••••••"
//               />
//             </div>
//           </div>

//           <Button fullWidth type="submit" disabled={loading}>
//             {loading ? (
//               <Loader2 className="animate-spin" size={18} />
//             ) : mode === 'signin' ? (
//               'Sign In'
//             ) : (
//               'Create Account'
//             )}
//           </Button>
//         </form>

//         <div className="flex items-center gap-3 my-6">
//           <div className="flex-grow border-t border-gray-200" />
//           <span className="text-xs text-gray-400 uppercase">or</span>
//           <div className="flex-grow border-t border-gray-200" />
//         </div>

//         <Button
//           fullWidth
//           variant="outline"
//           onClick={handleGoogleSignIn}
//           disabled={loading}
//           type="button"
//         >
//           <svg width="18" height="18" viewBox="0 0 48 48">
//             <path fill="#FFC107" d="M43.6 20.5H42V20.5H24V27.5H35.3C33.7 32.1 29.3 35.3 24 35.3C17.1 35.3 11.5 29.7 11.5 22.8C11.5 15.9 17.1 10.3 24 10.3C27.2 10.3 30.1 11.5 32.3 13.5L37.5 8.3C34.1 5.2 29.3 3.3 24 3.3C12.7 3.3 3.5 12.5 3.5 23.8C3.5 35.1 12.7 44.3 24 44.3C35.3 44.3 44.5 35.1 44.5 23.8C44.5 22.6 44.4 21.5 43.6 20.5Z" />
//             <path fill="#FF3D00" d="M6.3 14.7L12.7 19.4C14.4 15.2 18.8 12.3 24 12.3C27.2 12.3 30.1 13.5 32.3 15.5L37.5 10.3C34.1 7.2 29.3 5.3 24 5.3C16.3 5.3 9.7 9.1 6.3 14.7Z" />
//             <path fill="#4CAF50" d="M24 44.3C29.2 44.3 33.9 42.5 37.3 39.5L31.6 34.7C29.6 36.1 27 37 24 37C18.8 37 14.4 33.9 12.6 29.6L6.2 34.5C9.6 40.3 16.3 44.3 24 44.3Z" />
//             <path fill="#1976D2" d="M43.6 20.5H42V20.5H24V27.5H35.3C34.6 29.7 33.2 31.6 31.6 32.9L31.6 32.9L37.3 37.7C40.9 34.4 43.5 29.5 43.5 23.8C43.5 22.6 43.4 21.5 43.6 20.5Z" />
//           </svg>
//           Continue with Google
//         </Button>

//         <p className="text-center text-xs text-gray-400 mt-6">
//           {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
//           <button
//             type="button"
//             onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
//             className="text-green-600 font-medium hover:underline"
//           >
//             {mode === 'signin' ? 'Sign Up' : 'Sign In'}
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Auth;



// import React, { useState } from 'react';
// import { Mail, Lock, User as UserIcon, Loader2, CheckCircle } from 'lucide-react';
// import { Button } from './Button';
// import { signIn, signUp, signInWithGoogle } from '../services/authService';
// import { UserProfile } from '../types';

// interface AuthProps {
//   onAuthSuccess: (profile: UserProfile) => void;
// }

// type Mode = 'signin' | 'signup';

// const Auth: React.FC<AuthProps> = ({ onAuthSuccess }) => {
//   const [mode, setMode] = useState<Mode>('signin');
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [signupSuccess, setSignupSuccess] = useState(false);

//   const resetMessages = () => {
//     setError('');
//   };

//   const switchMode = (newMode: Mode) => {
//     setMode(newMode);
//     resetMessages();
//     setSignupSuccess(false);
//     setPassword('');
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     resetMessages();
//     setLoading(true);

//     if (mode === 'signup') {
//       const result = await signUp(name.trim(), email.trim(), password);
//       setLoading(false);
//       if (result.success) {
//         setSignupSuccess(true);
//       } else {
//         setError(result.error || 'Could not create account.');
//       }
//       return;
//     }

//     // Sign in
//     const result = await signIn(email.trim(), password);
//     setLoading(false);
//     if (result.success && result.profile) {
//       onAuthSuccess(result.profile);
//     } else {
//       setError(result.error || 'Could not sign in.');
//     }
//   };

//   const handleGoogleSignIn = async () => {
//     resetMessages();
//     setLoading(true);
//     const result = await signInWithGoogle();
//     setLoading(false);
//     if (result.success && result.profile) {
//       onAuthSuccess(result.profile);
//     } else {
//       setError(result.error || 'Google sign-in failed.');
//     }
//   };

//   if (signupSuccess) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
//         <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
//           <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
//             <CheckCircle size={32} />
//           </div>
//           <h2 className="text-xl font-bold text-gray-800 mb-2">Check your email</h2>
//           <p className="text-gray-600 mb-6">
//             We've sent a verification link to <span className="font-medium">{email}</span>.
//             Click the link, then come back here and sign in.
//           </p>
//           <Button fullWidth onClick={() => switchMode('signin')}>Go to Sign In</Button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
//       <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
//         <div className="text-center mb-6">
//           <h1 className="text-2xl font-bold text-green-700">MH Mart</h1>
//           <p className="text-gray-500 text-sm mt-1">Kalash Crockery</p>
//         </div>

//         {/* Tab Toggle */}
//         <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
//           <button
//             type="button"
//             onClick={() => switchMode('signin')}
//             className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${
//               mode === 'signin' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'
//             }`}
//           >
//             Sign In
//           </button>
//           <button
//             type="button"
//             onClick={() => switchMode('signup')}
//             className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${
//               mode === 'signup' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'
//             }`}
//           >
//             Sign Up
//           </button>
//         </div>

//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-3 py-2 mb-4">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {mode === 'signup' && (
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
//               <div className="relative">
//                 <UserIcon className="absolute left-3 top-2.5 text-gray-400" size={18} />
//                 <input
//                   type="text"
//                   required
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
//                   placeholder="Your name"
//                 />
//               </div>
//             </div>
//           )}

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
//             <div className="relative">
//               <Mail className="absolute left-3 top-2.5 text-gray-400" size={18} />
//               <input
//                 type="email"
//                 required
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
//                 placeholder="you@example.com"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
//             <div className="relative">
//               <Lock className="absolute left-3 top-2.5 text-gray-400" size={18} />
//               <input
//                 type="password"
//                 required
//                 minLength={6}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
//                 placeholder="••••••••"
//               />
//             </div>
//           </div>

//           <Button fullWidth type="submit" disabled={loading}>
//             {loading ? (
//               <Loader2 className="animate-spin" size={18} />
//             ) : mode === 'signin' ? (
//               'Sign In'
//             ) : (
//               'Create Account'
//             )}
//           </Button>
//         </form>

//         <div className="flex items-center gap-3 my-6">
//           <div className="flex-grow border-t border-gray-200" />
//           <span className="text-xs text-gray-400 uppercase">or</span>
//           <div className="flex-grow border-t border-gray-200" />
//         </div>

//         <Button
//           fullWidth
//           variant="outline"
//           onClick={handleGoogleSignIn}
//           disabled={loading}
//           type="button"
//         >
//           <svg width="18" height="18" viewBox="0 0 48 48">
//             <path fill="#FFC107" d="M43.6 20.5H42V20.5H24V27.5H35.3C33.7 32.1 29.3 35.3 24 35.3C17.1 35.3 11.5 29.7 11.5 22.8C11.5 15.9 17.1 10.3 24 10.3C27.2 10.3 30.1 11.5 32.3 13.5L37.5 8.3C34.1 5.2 29.3 3.3 24 3.3C12.7 3.3 3.5 12.5 3.5 23.8C3.5 35.1 12.7 44.3 24 44.3C35.3 44.3 44.5 35.1 44.5 23.8C44.5 22.6 44.4 21.5 43.6 20.5Z" />
//             <path fill="#FF3D00" d="M6.3 14.7L12.7 19.4C14.4 15.2 18.8 12.3 24 12.3C27.2 12.3 30.1 13.5 32.3 15.5L37.5 10.3C34.1 7.2 29.3 5.3 24 5.3C16.3 5.3 9.7 9.1 6.3 14.7Z" />
//             <path fill="#4CAF50" d="M24 44.3C29.2 44.3 33.9 42.5 37.3 39.5L31.6 34.7C29.6 36.1 27 37 24 37C18.8 37 14.4 33.9 12.6 29.6L6.2 34.5C9.6 40.3 16.3 44.3 24 44.3Z" />
//             <path fill="#1976D2" d="M43.6 20.5H42V20.5H24V27.5H35.3C34.6 29.7 33.2 31.6 31.6 32.9L31.6 32.9L37.3 37.7C40.9 34.4 43.5 29.5 43.5 23.8C43.5 22.6 43.4 21.5 43.6 20.5Z" />
//           </svg>
//           Continue with Google
//         </Button>

//         <p className="text-center text-xs text-gray-400 mt-6">
//           {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
//           <button
//             type="button"
//             onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
//             className="text-green-600 font-medium hover:underline"
//           >
//             {mode === 'signin' ? 'Sign Up' : 'Sign In'}
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Auth;



import React, { useState } from 'react';
import { Mail, Lock, User as UserIcon, Loader2, CheckCircle } from 'lucide-react';
import { Button } from './Button';
import { signIn, signUp, signInWithGoogle } from '../services/authService';
import { UserProfile } from '../types';

interface AuthProps {
  onAuthSuccess: (profile: UserProfile) => void;
}

type Mode = 'signin' | 'signup';

const Auth: React.FC<AuthProps> = ({ onAuthSuccess }) => {
  const [mode, setMode] = useState<Mode>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [signupSuccess, setSignupSuccess] = useState(false);

  const resetMessages = () => {
    setError('');
  };

  const switchMode = (newMode: Mode) => {
    setMode(newMode);
    resetMessages();
    setSignupSuccess(false);
    setPassword('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setLoading(true);

    if (mode === 'signup') {
      const result = await signUp(name.trim(), email.trim(), password);
      setLoading(false);
      if (result.success) {
        setSignupSuccess(true);
      } else {
        setError(result.error || 'Could not create account.');
      }
      return;
    }

    // Sign in
    const result = await signIn(email.trim(), password);
    setLoading(false);
    if (result.success && result.profile) {
      onAuthSuccess(result.profile);
    } else {
      setError(result.error || 'Could not sign in.');
    }
  };

  const handleGoogleSignIn = async () => {
    resetMessages();
    setLoading(true);
    const result = await signInWithGoogle();
    setLoading(false);
    if (result.success && result.profile) {
      onAuthSuccess(result.profile);
    } else {
      setError(result.error || 'Google sign-in failed.');
    }
  };

  if (signupSuccess) {
    return (
      <div className="flex items-center justify-center bg-gray-50 px-4 py-8 rounded-xl">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
            <CheckCircle size={32} />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Check your email</h2>
          <p className="text-gray-600 mb-6">
            We've sent a verification link to <span className="font-medium">{email}</span>.
            Click the link, then come back here and sign in.
          </p>
          <Button fullWidth onClick={() => switchMode('signin')}>Go to Sign In</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center bg-gray-50 px-4 py-8 rounded-xl">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-green-700">MH Mart</h1>
          <p className="text-gray-500 text-sm mt-1">Kalash Crockery</p>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
          <button
            type="button"
            onClick={() => switchMode('signin')}
            className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${
              mode === 'signin' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => switchMode('signup')}
            className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${
              mode === 'signup' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'
            }`}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-3 py-2 mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                  placeholder="Your name"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="••••••••"
              />
            </div>
          </div>

          <Button fullWidth type="submit" disabled={loading}>
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : mode === 'signin' ? (
              'Sign In'
            ) : (
              'Create Account'
            )}
          </Button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-grow border-t border-gray-200" />
          <span className="text-xs text-gray-400 uppercase">or</span>
          <div className="flex-grow border-t border-gray-200" />
        </div>

        <Button
          fullWidth
          variant="outline"
          onClick={handleGoogleSignIn}
          disabled={loading}
          type="button"
        >
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.6 20.5H42V20.5H24V27.5H35.3C33.7 32.1 29.3 35.3 24 35.3C17.1 35.3 11.5 29.7 11.5 22.8C11.5 15.9 17.1 10.3 24 10.3C27.2 10.3 30.1 11.5 32.3 13.5L37.5 8.3C34.1 5.2 29.3 3.3 24 3.3C12.7 3.3 3.5 12.5 3.5 23.8C3.5 35.1 12.7 44.3 24 44.3C35.3 44.3 44.5 35.1 44.5 23.8C44.5 22.6 44.4 21.5 43.6 20.5Z" />
            <path fill="#FF3D00" d="M6.3 14.7L12.7 19.4C14.4 15.2 18.8 12.3 24 12.3C27.2 12.3 30.1 13.5 32.3 15.5L37.5 10.3C34.1 7.2 29.3 5.3 24 5.3C16.3 5.3 9.7 9.1 6.3 14.7Z" />
            <path fill="#4CAF50" d="M24 44.3C29.2 44.3 33.9 42.5 37.3 39.5L31.6 34.7C29.6 36.1 27 37 24 37C18.8 37 14.4 33.9 12.6 29.6L6.2 34.5C9.6 40.3 16.3 44.3 24 44.3Z" />
            <path fill="#1976D2" d="M43.6 20.5H42V20.5H24V27.5H35.3C34.6 29.7 33.2 31.6 31.6 32.9L31.6 32.9L37.3 37.7C40.9 34.4 43.5 29.5 43.5 23.8C43.5 22.6 43.4 21.5 43.6 20.5Z" />
          </svg>
          Continue with Google
        </Button>

        <p className="text-center text-xs text-gray-400 mt-6">
          {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
            className="text-green-600 font-medium hover:underline"
          >
            {mode === 'signin' ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;