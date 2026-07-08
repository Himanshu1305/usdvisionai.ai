import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import StructuredData from './StructuredData';

export default function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://usdvisionai.com/',
    },
    ...pathnames.map((name, index) => ({
      '@type': 'ListItem',
      position: index + 2,
      name: name.charAt(0).toUpperCase() + name.slice(1).replace(/-/g, ' '),
      item: `https://usdvisionai.com/${pathnames.slice(0, index + 1).join('/')}`,
    })),
  ];

  const breadcrumbStructuredData = {
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  if (pathnames.length === 0) return null;

  return (
    <>
      <StructuredData type="BreadcrumbList" data={breadcrumbStructuredData} />
      <nav className="container mx-auto px-6 py-4" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <Link to="/" className="text-gray-100 hover:text-[#c9a961] transition-colors flex items-center gap-1">
              <Home className="w-4 h-4" />
              Home
            </Link>
          </li>
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
            const isLast = index === pathnames.length - 1;
            const displayName = name.charAt(0).toUpperCase() + name.slice(1).replace(/-/g, ' ');

            return (
              <li key={name} className="flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-gray-600" />
                {isLast ? (
                  <span className="text-[#c9a961] font-medium">{displayName}</span>
                ) : (
                  <Link to={routeTo} className="text-gray-100 hover:text-[#c9a961] transition-colors">
                    {displayName}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}