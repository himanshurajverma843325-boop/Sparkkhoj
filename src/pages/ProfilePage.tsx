import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { User, Camera, Phone, FileText, Save, CheckCircle } from 'lucide-react';

export function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    // Local storage se user data nikalna
    const savedUser = JSON.parse(localStorage.getItem('user') || '{}');
    setUser(savedUser);
    if (savedUser.profile_pic) {
        setPreviewUrl(`http://127.0.0.1:5001/${savedUser.profile_pic}`);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('id', user.id);
    formData.append('name', user.name);
    formData.append('bio', user.bio || '');
    formData.append('phone', user.phone_number || '');
    if (selectedFile) formData.append('profile_pic', selectedFile);

    try {
      const response = await fetch('http://127.0.0.1:5001/update-profile', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (data.status === "Success") {
        setMessage("✅ Profile Updated Successfully!");
        // Local storage ko naye data ke saath update karein
        const updatedUser = { ...user, profile_pic: data.profile_pic_url || user.profile_pic };
        localStorage.setItem('user', JSON.stringify(updatedUser));
      } else {
        setMessage("❌ Update Failed: " + data.message);
      }
    } catch (err) {
      setMessage("❌ Connection Error to Backend");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="p-10 text-center">Loading Profile...</div>;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-card rounded-3xl border border-border shadow-2xl mt-10">
      <div className="flex items-center gap-4 mb-8 border-b pb-6 border-border/50">
        <div className="relative group">
          <div className="w-24 h-24 rounded-full bg-accent/10 overflow-hidden border-2 border-accent/50">
            {previewUrl ? (
              <img src={previewUrl} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <User className="w-full h-full p-4 text-accent" />
            )}
          </div>
          <label className="absolute bottom-0 right-0 p-2 bg-accent text-white rounded-full cursor-pointer hover:scale-110 transition-all">
            <Camera className="w-4 h-4" />
            <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
          </label>
        </div>
        <div>
          <h2 className="text-2xl font-black italic tracking-tighter text-foreground uppercase">{user.name}</h2>
          <p className="text-muted-foreground text-xs uppercase font-bold tracking-widest">Athlete Profile</p>
        </div>
      </div>

      <form onSubmit={handleUpdate} className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-accent flex items-center gap-2">
            <User className="w-3 h-3" /> Full Name
          </label>
          <Input 
            value={user.name} 
            onChange={(e) => setUser({...user, name: e.target.value})}
            className="rounded-xl border-border bg-secondary/20"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-accent flex items-center gap-2">
            <Phone className="w-3 h-3" /> Phone Number
          </label>
          <Input 
            value={user.phone_number || ''} 
            onChange={(e) => setUser({...user, phone_number: e.target.value})}
            placeholder="Enter mobile for OTP login"
            className="rounded-xl border-border bg-secondary/20"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-accent flex items-center gap-2">
            <FileText className="w-3 h-3" /> Bio / Achievements
          </label>
          <textarea 
            value={user.bio || ''} 
            onChange={(e) => setUser({...user, bio: e.target.value})}
            placeholder="Tell us about your sports journey..."
            className="w-full p-4 rounded-xl border border-border bg-secondary/20 text-sm focus:ring-2 focus:ring-accent outline-none min-h-[100px]"
          />
        </div>

        {message && (
          <div className={`p-4 rounded-xl text-sm font-bold flex items-center gap-2 ${message.includes('✅') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
            <CheckCircle className="w-4 h-4" /> {message}
          </div>
        )}

        <Button 
          type="submit" 
          disabled={loading}
          className="w-full h-14 rounded-xl bg-accent hover:bg-accent/90 text-white font-bold text-lg shadow-lg gap-2"
        >
          {loading ? 'Updating...' : <><Save className="w-5 h-5" /> Save Changes</>}
        </Button>
      </form>
    </div>
  );
}