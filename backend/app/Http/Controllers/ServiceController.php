<?php

namespace App\Http\Controllers;

use App\Models\Service;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    public function index(Request $request)
    {
        $services = Service::with('product')
            ->where('user_id', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $services
        ]);
    }

    public function show($id)
    {
        $service = Service::with('product')
            ->where('user_id', $request->user()->id)
            ->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $service
        ]);
    }

    public function vpnCredentials($id)
    {
        $service = Service::where('type', 'vpn')
            ->where('user_id', $request->user()->id)
            ->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => [
                'credentials' => $service->credentials,
                'configuration' => $service->configuration,
            ]
        ]);
    }

    public function hostingDetails($id)
    {
        $service = Service::where('type', 'hosting')
            ->where('user_id', $request->user()->id)
            ->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => [
                'credentials' => $service->credentials,
                'configuration' => $service->configuration,
                'nameservers' => ['ns1.example.com', 'ns2.example.com'],
            ]
        ]);
    }

    public function vpsDetails($id)
    {
        $service = Service::where('type', 'vps')
            ->where('user_id', $request->user()->id)
            ->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => [
                'credentials' => $service->credentials,
                'configuration' => $service->configuration,
                'ip_address' => $service->configuration['ip_address'] ?? null,
            ]
        ]);
    }
}
