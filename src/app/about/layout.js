export default function AboutLayout({children}) {
    return (
        <div className="flex h-screen w-auto overflow-hidden bg-gray-100">
            <aside className="w-72 p-6 bg-white">
                ... Left Profile
            </aside>
            <main className="flex-1 overflow-y-auto p-6">
                {children}
            </main>
            <aside className="w-72 p-6 bg-white">
                ... Left Profile
            </aside>
        </div>
    )
}