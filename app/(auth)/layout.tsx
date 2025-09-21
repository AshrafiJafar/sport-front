export default function AuthLayout({ children }: { readonly children: React.ReactNode }) {
    return (
        <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900">
            {children}
        </div>
    );
}