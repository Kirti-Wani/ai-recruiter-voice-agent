"use client";
import { useUser } from '@/app/provider';
import { Button } from '@/components/ui/button';
import { supabase } from '@/services/supabaseClient';
import { Video } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import InterviewCard from './InterviewCard';

function LatestInterviewList() {
  const [interviewList, setInterviewList] = useState([]); // ✅ fixed spelling + init as []
  const { user } = useUser();

  useEffect(() => {
    if (user) {
      getInterviewList();
    }
  }, [user]);

  const getInterviewList = async () => {
    const { data: Interviews, error } = await supabase
      .from('Interviews')
      .select('*')
      .eq('userEmail', user?.email)
      .order('id', { ascending: false })
      .limit(6);

    if (error) {
      console.error('Error fetching interviews:', error);
      setInterviewList([]); // ✅ ensure non-null
    } else {
      setInterviewList(Interviews || []); // ✅ fallback to empty array
    }
  };

  return (
    <div>
      <h2 className="my-5 font-bold text-2xl">Previously Created Interviews</h2>

      {/* ✅ Safe optional chaining */}
      {interviewList?.length === 0 && (
        <div className="p-5 flex flex-col gap-3 items-center mt-5">
          <Video className="h-10 w-10 text-primary" />
          <h2>You don't have any interview created!!</h2>
          <Button>+ Create New Interview</Button>
        </div>
      )}

      {interviewList?.length > 0 && (
        <div className="mt-5 grid grid-cols-2 xl:grid-cols-3 gap-5">
          {interviewList.map((interview, index) => (
            <InterviewCard interview={interview} key={index} />
          ))}
        </div>
      )}
    </div>
  );
}

export default LatestInterviewList;
