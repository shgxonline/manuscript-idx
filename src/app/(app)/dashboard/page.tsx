"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getProjects } from '@/lib/api';
import { PlusCircle, MoreVertical, AlertTriangle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

function ProjectSkeleton() {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="p-0">
        <Skeleton className="w-full aspect-[3/4]" />
      </CardHeader>
      <CardContent className="p-4">
        <Skeleton className="h-6 w-3/4 mb-2" />
        <Skeleton className="h-4 w-1/2" />
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Skeleton className="h-4 w-1/3" />
      </CardFooter>
    </Card>
  );
}

export default function DashboardPage() {
  const { data: projects, isLoading, isError, error } = useQuery({
    queryKey: ['projects'],
    queryFn: getProjects,
  });

  return (
    <div className="container mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">My Books</h1>
          <p className="text-muted-foreground">Manage your projects from here.</p>
        </div>
        <Button asChild style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }} className="w-full sm:w-auto">
          <Link href="/upload">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Project
          </Link>
        </Button>
      </div>

      {isError && (
        <div className="text-destructive bg-destructive/10 border border-destructive/20 rounded-lg p-4 flex items-center gap-4">
          <AlertTriangle />
          <div>
            <h3 className="font-bold">Error</h3>
            <p>Could not fetch projects: {error.message}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {isLoading && Array.from({ length: 4 }).map((_, i) => <ProjectSkeleton key={i} />)}
        
        {projects?.map((project) => (
          <Card key={project.id} className="group overflow-hidden">
            <CardHeader className="p-0 relative">
              <Link href={`/project/${project.id}/format`}>
                <Image
                  src={project.imageUrl}
                  alt={`Cover for ${project.title}`}
                  width={600}
                  height={800}
                  className="w-full object-cover aspect-[3/4] transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={project['data-ai-hint']}
                />
              </Link>
               <div className="absolute top-2 right-2">
                 <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-black/30 hover:bg-black/50 text-white">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Edit Details</DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/project/${project.id}/format`}>Format</Link>
                    </DropdownMenuItem>
                     <DropdownMenuItem asChild>
                      <Link href={`/project/${project.id}/cover`}>Cover Design</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <CardTitle className="font-headline text-lg truncate">{project.title}</CardTitle>
              <p className="text-sm text-muted-foreground">{project.genre}</p>
            </CardContent>
            <CardFooter className="p-4 pt-0">
               <p className="text-xs text-muted-foreground">Last edited: {project.lastEdited}</p>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
