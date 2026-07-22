import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { PageHeader } from "@/components/app/PageHeader";
import { EmptyState } from "@/components/app/EmptyState";
import { useMockData } from "@/context/mock-data-context";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Plus, Smartphone, Trash2, FileText, Sparkles, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { Device, ReplacementStatus } from "@/types";

export const Route = createFileRoute("/app/devices")({
  component: DevicesPage,
});

const initialForm = {
  brand: "",
  model: "",
  serialNumber: "",
  batteryHealth: 90,
  cycleCount: 200,
  batteryType: "Li-ion",
  replacementStatus: "Original" as ReplacementStatus,
};

function DevicesPage() {
  const { devices, addDevice, deleteDevice, generatePassport } = useMockData();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(initialForm);

  const filtered = devices.filter((d) => {
    const q = query.toLowerCase();
    return (
      !q ||
      d.brand.toLowerCase().includes(q) ||
      d.model.toLowerCase().includes(q) ||
      d.serialNumber.toLowerCase().includes(q) ||
      d.id.toLowerCase().includes(q)
    );
  });

  const handleAdd = () => {
    if (!form.brand || !form.model || !form.serialNumber) {
      toast.error("Brand, model and serial number are required");
      return;
    }
    const created = addDevice(form);
    toast.success(`Added ${created.brand} ${created.model}`);
    setForm(initialForm);
    setOpen(false);
  };

  const [analyzingDevice, setAnalyzingDevice] = useState<Device | null>(null);
  const [analysisStep, setAnalysisStep] = useState(0);
  const navigate = useNavigate();

  const AI_STEPS = [
    "Analyzing Battery Health...",
    "Verifying Battery Authenticity...",
    "Calculating Residual Commercial Life...",
    "Evaluating Commercial Risk...",
    "Generating Battery Passport...",
  ];

  useEffect(() => {
    if (!analyzingDevice) return;

    if (analysisStep < AI_STEPS.length) {
      const timer = setTimeout(() => {
        setAnalysisStep((s) => s + 1);
      }, 700);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        const p = generatePassport(analyzingDevice.id);
        setAnalyzingDevice(null);
        if (p) {
          toast.success(`Passport ${p.id} generated`);
          navigate({ to: "/app/passports/$passportId", params: { passportId: p.id } });
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [analyzingDevice, analysisStep, generatePassport, navigate, AI_STEPS.length]);

  const handleGenerate = (device: Device) => {
    setAnalyzingDevice(device);
    setAnalysisStep(0);
  };

  const handleDelete = (device: Device) => {
    deleteDevice(device.id);
    toast.success(`Removed ${device.brand} ${device.model}`);
  };

  return (
    <div>
      <PageHeader
        title="Devices"
        description="Track every device in your refurbishment pipeline."
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Add Device
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add device</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <Label>Brand</Label>
                  <Input
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    placeholder="Apple"
                  />
                </div>
                <div>
                  <Label>Model</Label>
                  <Input
                    value={form.model}
                    onChange={(e) => setForm({ ...form, model: e.target.value })}
                    placeholder="iPhone 13"
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label>Serial number</Label>
                  <Input
                    value={form.serialNumber}
                    onChange={(e) => setForm({ ...form, serialNumber: e.target.value })}
                    placeholder="SN000000000"
                  />
                </div>
                <div>
                  <Label>Battery health (%)</Label>
                  <Input
                    type="number"
                    min={0}
                    max={100}
                    value={form.batteryHealth}
                    onChange={(e) =>
                      setForm({ ...form, batteryHealth: Number(e.target.value) })
                    }
                  />
                </div>
                <div>
                  <Label>Cycle count</Label>
                  <Input
                    type="number"
                    min={0}
                    value={form.cycleCount}
                    onChange={(e) => setForm({ ...form, cycleCount: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <Label>Battery type</Label>
                  <Select
                    value={form.batteryType}
                    onValueChange={(v) => setForm({ ...form, batteryType: v })}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Li-ion">Li-ion</SelectItem>
                      <SelectItem value="Li-Polymer">Li-Polymer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Replacement status</Label>
                  <Select
                    value={form.replacementStatus}
                    onValueChange={(v) =>
                      setForm({ ...form, replacementStatus: v as ReplacementStatus })
                    }
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Original">Original</SelectItem>
                      <SelectItem value="OEM Replacement">OEM Replacement</SelectItem>
                      <SelectItem value="Third-Party">Third-Party</SelectItem>
                      <SelectItem value="Unknown">Unknown</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button onClick={handleAdd}>Add device</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <Card>
        <CardContent className="p-4">
          <Input
            placeholder="Search brand, model, serial…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="mb-4 max-w-sm"
          />
          {filtered.length === 0 ? (
            <EmptyState
              icon={Smartphone}
              title="No devices yet"
              description="Add a device to get started with certification."
            />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Device</TableHead>
                    <TableHead>Serial</TableHead>
                    <TableHead>Health</TableHead>
                    <TableHead>Cycles</TableHead>
                    <TableHead>Replacement</TableHead>
                    <TableHead>Passport</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((d) => (
                    <TableRow key={d.id}>
                      <TableCell>
                        <div className="font-medium">{d.brand} {d.model}</div>
                        <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{d.id}</div>
                      </TableCell>
                      <TableCell className="font-mono text-xs">{d.serialNumber}</TableCell>
                      <TableCell>{d.batteryHealth}%</TableCell>
                      <TableCell>{d.cycleCount}</TableCell>
                      <TableCell className="text-sm">{d.replacementStatus}</TableCell>
                      <TableCell>
                        <span className="text-xs">{d.passportStatus}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          {d.passportStatus !== "Generated" && (
                            <Button size="sm" variant="outline" onClick={() => handleGenerate(d)}>
                              <FileText className="mr-1 h-3.5 w-3.5" /> Generate
                            </Button>
                          )}
                          <Button size="sm" variant="ghost" onClick={() => handleDelete(d)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={!!analyzingDevice} onOpenChange={() => {}}>
        <DialogContent className="sm:max-w-md [&>button]:hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Engine Analysis
            </DialogTitle>
          </DialogHeader>
          <div className="py-6">
            <div className="mb-6 flex justify-center">
              {analysisStep < AI_STEPS.length ? (
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-muted border-t-primary animate-spin" />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-8 w-8" />
                </div>
              )}
            </div>
            <div className="space-y-4">
              {AI_STEPS.map((step, idx) => {
                const isActive = analysisStep === idx;
                const isComplete = analysisStep > idx;
                const isPending = analysisStep < idx;

                return (
                  <div
                    key={step}
                    className={`flex items-center gap-3 text-sm transition-opacity duration-300 ${isPending ? "opacity-30" : "opacity-100"}`}
                  >
                    <div className="flex w-5 justify-center">
                      {isComplete ? (
                        <Check className="h-4 w-4 text-green-500" />
                      ) : isActive ? (
                        <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                      ) : (
                        <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground/30" />
                      )}
                    </div>
                    <span className={isActive ? "font-medium" : isComplete ? "text-muted-foreground" : ""}>
                      {step}
                    </span>
                    {isComplete && (
                      <span className="ml-auto text-xs font-medium text-green-500">Completed</span>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-6">
              <Progress value={(analysisStep / AI_STEPS.length) * 100} className="h-2" />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
