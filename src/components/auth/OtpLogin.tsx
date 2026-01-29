import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { User, Phone, ArrowRight, Trophy, MapPin, ChevronDown, Loader2 } from 'lucide-react';

export function OTPLogin() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    state: '',
    district: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [indiaData, setIndiaData] = useState<any[]>([]); // Pura India ka data
  const [districts, setDistricts] = useState<string[]>([]); // Selected state ke districts

  // 1. Backend se saare States aur Districts fetch karna
  useEffect(() => {
    fetch('http://127.0.0.1:5001/india_data') // Is route ko hum abhi backend mein ensure karenge
      .then(res => res.json())
      .then(data => {
        if (data.states) {
          setIndiaData(data.states);
        }
      })
      .catch(err => console.error("Error fetching India data:", err));
  }, []);

  // 2. Jab State badlega, toh wahi ke saare districts load honge
  const handleStateChange = (stateName: string) => {
    const selectedStateObj = indiaData.find(s => s.state === stateName);
    setFormData({ ...formData, state: stateName, district: '' });
    if (selectedStateObj) {
      setDistricts(selectedStateObj.districts);
    } else {
      setDistricts([]);
    }
  };

  const handleDirectLogin = async () => {
    if (!formData.name || !formData.phone || !formData.state || !formData.district) {
      alert("Bhai, saari details bharna zaroori hai!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('http://127.0.0.1:5001/direct-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      if (data.status === "Success") {
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = '/dashboard';
      } else {
        alert("Login Error: " + data.message);
      }
    } catch (err) {
      alert("Backend (Port 5001) connection failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-8 bg-card rounded-3xl border border-border shadow-2xl relative">
      <div className="text-center mb-8">
        <Trophy className="w-12 h-12 text-accent mx-auto mb-2" />
        <h2 className="text-3xl font-black italic uppercase tracking-tighter text-foreground italic">SparkKhoj</h2>
        <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-[3px]">National Scouting Portal</p>
      </div>

      <div className="space-y-4">
        {/* Name Input */}
        <div className="relative">
          <User className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
          <Input 
            placeholder="Full Name" 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="h-14 pl-12 rounded-xl text-lg font-bold bg-secondary/20 border-none"
          />
        </div>

        {/* Phone Input */}
        <div className="relative">
          <Phone className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
          <Input 
            placeholder="10-Digit Phone" 
            value={formData.phone} 
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="h-14 pl-12 rounded-xl text-lg font-bold bg-secondary/20 border-none"
            maxLength={10}
          />
        </div>

        {/* State Dropdown (Dynamic) */}
        <div className="relative">
          <MapPin className="absolute left-4 top-4 w-5 h-5 text-muted-foreground z-10" />
          <select 
            value={formData.state}
            onChange={(e) => handleStateChange(e.target.value)}
            className="w-full h-14 pl-12 pr-4 rounded-xl text-lg font-bold bg-secondary/20 border-none appearance-none cursor-pointer focus:ring-2 focus:ring-accent outline-none"
          >
            <option value="">Select State</option>
            {indiaData.map((s: any) => (
              <option key={s.state} value={s.state}>{s.state}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-4 w-5 h-5 text-muted-foreground pointer-events-none" />
        </div>

        {/* District Dropdown (Dynamic & Dependent) */}
        <div className={`relative ${!formData.state ? 'opacity-50' : 'opacity-100'}`}>
          <MapPin className="absolute left-4 top-4 w-5 h-5 text-muted-foreground z-10" />
          <select 
            disabled={!formData.state}
            value={formData.district}
            onChange={(e) => setFormData({...formData, district: e.target.value})}
            className="w-full h-14 pl-12 pr-4 rounded-xl text-lg font-bold bg-secondary/20 border-none appearance-none cursor-pointer focus:ring-2 focus:ring-accent outline-none"
          >
            <option value="">Select District</option>
            {districts.map((dist: string) => (
              <option key={dist} value={dist}>{dist}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-4 w-5 h-5 text-muted-foreground pointer-events-none" />
        </div>

        <Button 
          onClick={handleDirectLogin} 
          disabled={loading} 
          className="w-full h-14 bg-accent hover:bg-accent/90 text-white font-black rounded-xl gap-2 text-lg uppercase shadow-lg mt-4"
        >
          {loading ? <Loader2 className="animate-spin" /> : 'Start Scouting Journey'} <ArrowRight className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}