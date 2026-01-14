import { RegisterForm } from '@/components/auth/RegisterForm';

const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-5" />
      <div className="relative bg-card rounded-2xl shadow-xl p-8 border border-border">
        <RegisterForm />
      </div>
    </div>
  );
};

export default RegisterPage;
