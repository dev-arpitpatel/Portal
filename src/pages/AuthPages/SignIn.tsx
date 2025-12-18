import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";
import SignInForm from "../../components/auth/SignInForm";

export default function SignIn() {
  return (
    <>
     
           <PageMeta
        title="Aquarius Influence Portal SignIn Dashboard | Admin & Client"
        description="Role-based dashboard with tailored navigation for clients and admins to manage products, invoices, documents, and more."
      />
      <AuthLayout>
        <SignInForm />
      </AuthLayout>
    </>
  );
}
