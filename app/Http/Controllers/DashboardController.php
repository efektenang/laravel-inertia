<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        sleep(1);
        return inertia('Home', [
            'name' => 'Efektenang',
        ]);
    }
}
