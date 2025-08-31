import Link from 'next/link'

interface HeaderProps {
  title: string
  showBackButton?: boolean
  backUrl?: string
  rightContent?: React.ReactNode
}

export default function Header({ 
  title, 
  showBackButton = false, 
  backUrl = '/', 
  rightContent 
}: HeaderProps) {
  return (
    <div className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            {title}
          </Link>
          <div className="flex items-center space-x-4">
            {rightContent}
            {showBackButton && (
              <Link href={backUrl} className="text-gray-600 hover:text-gray-800">
                ← Back to Home
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
