import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { addDays, format } from "date-fns";
import { CgArrowRight, CgCalendar } from "react-icons/cg";
import { destinations } from "@/data/destinations";

export default function ConsultationModal() {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm();

  const [dateRange, setDateRange] = useState({
    from: new Date(),
    to: addDays(new Date(), 14),
  });

  const onSubmit = (data) => {
    console.log(data);
    reset();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="flex w-fit cursor-pointer items-center gap-1.5 rounded-md bg-[#9CEFCA] px-6 py-2.5 text-xs font-semibold text-neutral-700 hover:bg-[#90debb] sm:px-4">
          Book <span className="max-sm:hidden">Consultation</span>
          <CgArrowRight size={18} className="max-sm:hidden" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-neutral-700">
            Book a Consultation
          </DialogTitle>
          <DialogDescription>
            Fill in your details, and we will get back to you soon.
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-4 grid max-h-[72.5dvh] gap-6 overflow-y-auto [&_:is(input,textarea)]:focus-visible:ring-0 [&_label]:text-neutral-700"
        >
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              {...register("name", { required: "Full name is required" })}
            />
            {errors.name && (
              <p className="text-[13px]/[1] text-red-500">
                {errors.name.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && (
              <p className="text-[13px]/[1] text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="destination">Preferred Destination to Study</Label>
            <Controller
              control={control}
              name="destination"
              rules={{ required: "Preferred destination is required" }}
              render={({ field: { onChange, value } }) => (
                <Select value={value || ""} onValueChange={onChange}>
                  <SelectTrigger
                    id="destination"
                    className="hover:bg-accent hover:!text-accent-foreground w-full transition-all"
                  >
                    <SelectValue placeholder="Select a destination" />
                  </SelectTrigger>
                  <SelectContent>
                    {destinations.map((destination) => {
                      return (
                        <SelectItem
                          key={`destination-form-${destination.name}`}
                          value={destination.name}
                        >
                          {destination.name}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.destination && (
              <p className="text-[13px]/[1] text-red-500">
                {errors.destination.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="dateRange">Preferred Date for Consultation</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="dateRange"
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  <CgCalendar className="mr-2" />
                  {format(dateRange.from, "LLL dd, y")} -{" "}
                  {format(dateRange.to, "LLL dd, y")}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={dateRange.from}
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="space-y-2">
            <Label htmlFor="comments">Additional Comments (Optional)</Label>
            <Textarea
              id="comments"
              className="h-24 resize-none"
              {...register("comments")}
            />
          </div>
          <DialogFooter>
            <Button
              type="submit"
              className="cursor-pointer rounded-md bg-[#9CEFCA] px-4 py-2.5 text-xs font-semibold text-neutral-700 hover:bg-[#90debb]"
            >
              Submit
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
