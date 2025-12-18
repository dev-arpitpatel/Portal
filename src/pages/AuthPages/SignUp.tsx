import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";
import SignUpForm from "../../components/auth/SignUpForm";

export default function SignUp() {
  return (
    <>
    
           <PageMeta
        title="Aquarius Influence Portal SignUp Dashboard | Admin & Client"
        description="Role-based dashboard with tailored navigation for clients and admins to manage products, invoices, documents, and more."
      />
      <AuthLayout>
        <SignUpForm />
      </AuthLayout>
    </>
  );
}
