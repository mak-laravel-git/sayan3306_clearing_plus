"use client";

import {
  Clock,
  Eye,
  Film,
  MoreHorizontal,
  Pencil,
  PlayCircle,
  Trash2,
  Upload,
} from "lucide-react";
import { useMemo, useState } from "react";

import { ListToolbar } from "@/components/portal-ui/list-toolbar";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { StatGrid } from "@/components/portal-ui/stat-grid";
import { TablePager, usePager } from "@/components/portal-ui/table-pager";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { videoLibrary, type VideoUpload } from "@/lib/preview/player";
import { cn } from "cn";

const STATUS_BADGE: Record<
  VideoUpload["status"],
  { label: string; variant: "success" | "warning" | "neutral" }
> = {
  approved: { label: "Approved", variant: "success" },
  pending: { label: "In moderation", variant: "warning" },
  rejected: { label: "Rejected", variant: "neutral" },
};

const THUMBS = [
  "from-secondary via-secondary to-primary",
  "from-primary via-primary to-secondary",
  "from-emerald-700 via-emerald-800 to-secondary",
  "from-slate-700 via-secondary to-slate-900",
];

function Thumbnail({
  video,
  index,
  large,
}: {
  video: VideoUpload;
  index: number;
  large?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg bg-linear-to-br text-white",
        THUMBS[index % THUMBS.length],
      )}
    >
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/40 to-transparent" />
      <PlayCircle
        className={cn("relative opacity-90", large ? "size-16" : "size-10")}
      />
      <span className="absolute right-2 bottom-2 rounded bg-black/65 px-1.5 py-0.5 text-[11px] font-semibold">
        {video.duration}
      </span>
    </div>
  );
}

export function VideosScreen() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  const [category, setCategory] = useState("all");
  const [detail, setDetail] = useState<{
    video: VideoUpload;
    index: number;
  } | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);

  const filtered = useMemo(
    () =>
      videoLibrary.filter(
        (video) =>
          (tab === "all" || video.status === tab) &&
          (category === "all" || video.category === category) &&
          video.title.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [search, tab, category],
  );
  const pager = usePager(filtered, 6);
  const count = (status: VideoUpload["status"]) =>
    videoLibrary.filter((video) => video.status === status).length;
  const views = videoLibrary.reduce((sum, video) => sum + video.views, 0);
  const categories = [...new Set(videoLibrary.map((video) => video.category))];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Video Uploads"
        description="Up to 5 clips · MP4 or MOV · 500 MB each. Clubs only see a video once moderation has approved it."
        actions={
          <>
            <PreviewBadge />
            <Button onClick={() => setUploadOpen(true)}>
              <Upload data-icon="inline-start" aria-hidden />
              Upload video
            </Button>
          </>
        }
      />

      <StatGrid>
        <StatCard
          label="Videos uploaded"
          value={videoLibrary.length}
          icon={Film}
          note="Up to 5 clips · 500 MB each"
          tone="muted"
        />
        <StatCard
          label="Approved"
          value={count("approved")}
          icon={PlayCircle}
          note="Visible to verified clubs"
          tone="success"
        />
        <StatCard
          label="In moderation"
          value={count("pending")}
          icon={Clock}
          note="Reviewed within 24 hours"
          tone="muted"
        />
        <StatCard
          label="Total views"
          value={views.toLocaleString("en-GB")}
          icon={Eye}
          note="From club scouts"
          tone="primary"
          trend={[12, 30, 28, 52, 61, 80, 96]}
        />
      </StatGrid>

      <Panel
        title="Your videos"
        description="Search, filter by status or category and open any video."
      >
        <div className="flex flex-col gap-5">
          <ListToolbar
            search={search}
            onSearchChange={(value) => {
              setSearch(value);
              pager.reset();
            }}
            placeholder="Search videos"
            tabs={{
              value: tab,
              onChange: (value) => {
                setTab(value);
                pager.reset();
              },
              items: [
                { value: "all", label: "All", count: videoLibrary.length },
                {
                  value: "approved",
                  label: "Approved",
                  count: count("approved"),
                },
                {
                  value: "pending",
                  label: "In moderation",
                  count: count("pending"),
                },
                {
                  value: "rejected",
                  label: "Rejected",
                  count: count("rejected"),
                },
              ],
            }}
            filters={[
              {
                id: "category",
                label: "Category",
                value: category,
                onChange: (value) => {
                  setCategory(value);
                  pager.reset();
                },
                options: [
                  { value: "all", label: "All categories" },
                  ...categories.map((name) => ({ value: name, label: name })),
                ],
              },
            ]}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {pager.slice.map((video, position) => {
              const index = videoLibrary.indexOf(video);
              const status = STATUS_BADGE[video.status];
              return (
                <Card key={video.id} size="sm" className="gap-3">
                  <button
                    type="button"
                    className="px-(--card-spacing) text-left"
                    onClick={() => setDetail({ video, index })}
                    aria-label={`Open ${video.title}`}
                  >
                    <Thumbnail video={video} index={index + position * 0} />
                  </button>
                  <div className="px-(--card-spacing)">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm leading-5 font-semibold text-foreground">
                        {video.title}
                      </p>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            aria-label={`Actions for ${video.title}`}
                          >
                            <MoreHorizontal aria-hidden />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onSelect={() => setDetail({ video, index })}
                          >
                            <PlayCircle aria-hidden /> Open
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={() => previewToast("Editing a video")}
                          >
                            <Pencil aria-hidden /> Edit details
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            variant="destructive"
                            onSelect={() => previewToast("Deleting a video")}
                          >
                            <Trash2 aria-hidden /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {video.category} · {video.uploadedAt}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <Badge variant={status.variant}>{status.label}</Badge>
                      {video.status === "approved" ? (
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Eye className="size-3.5" />
                          {video.views}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
          {pager.slice.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No videos match these filters.
            </p>
          ) : null}
          <TablePager pager={pager} noun="videos" />
        </div>
      </Panel>

      <Sheet
        open={detail !== null}
        onOpenChange={(open) => !open && setDetail(null)}
      >
        <SheetContent className="sm:max-w-lg">
          {detail ? (
            <>
              <SheetHeader>
                <SheetTitle>{detail.video.title}</SheetTitle>
                <SheetDescription>
                  {detail.video.category} · {detail.video.uploadedAt}
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col gap-4 px-4">
                <Thumbnail video={detail.video} index={detail.index} large />
                <div className="flex items-center gap-2">
                  <Badge variant={STATUS_BADGE[detail.video.status].variant}>
                    {STATUS_BADGE[detail.video.status].label}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {detail.video.views} views
                  </span>
                </div>
                <p className="text-sm leading-6 text-muted-foreground">
                  {detail.video.status === "approved"
                    ? "Approved by moderation. Verified clubs can watch this video from your profile."
                    : detail.video.status === "pending"
                      ? "Moderation is checking this video. You will get a message when it is done."
                      : "Moderation could not approve this video. Check that it shows you playing and upload a new version."}
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => previewToast("Editing a video")}
                  >
                    <Pencil data-icon="inline-start" aria-hidden /> Edit details
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => previewToast("Deleting a video")}
                  >
                    <Trash2 data-icon="inline-start" aria-hidden /> Delete
                  </Button>
                </div>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>

      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload a video</DialogTitle>
            <DialogDescription>
              MP4 or MOV, up to 500 MB. A moderator watches every video before
              clubs can.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="video-title">Title</Label>
              <Input
                id="video-title"
                placeholder="Match highlights vs Kingsmere United"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="video-file">File</Label>
              <Input
                id="video-file"
                type="file"
                accept="video/*"
                className="h-9 pt-1.5"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setUploadOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                previewToast("Uploading a video");
                setUploadOpen(false);
              }}
            >
              Upload
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
