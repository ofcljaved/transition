import { CardContainer } from '@/components/card-container';
import { unstable_ViewTransition as ViewTransition } from 'react'

export default function Page() {
  return (
    <main className="container mx-auto p-4 h-full mt-[5%] space-y-4 md:space-y-8 text-center">
      <ViewTransition name="heading">
        <h1 className="text-4xl font-medium inline-block">View Transition</h1>
      </ViewTransition>
      <CardContainer />
    </main>
  );
}

